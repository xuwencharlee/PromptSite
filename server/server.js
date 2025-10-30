import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 验证 DeepSeek API Key
const DEEPSEEK_API_KEY = process.env.VITE_DEEPSEEK_API_KEY;
const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

if (!DEEPSEEK_API_KEY) {
  console.warn('⚠️  警告: 未配置 DEEPSEEK_API_KEY，请在 server/.env 文件中设置');
  console.warn('⚠️  服务器将启动，但无法生成网站，请配置 API Key 后重启');
}

// 初始化 DeepSeek API（兼容 OpenAI 格式）
// 注意：即使没有 API Key 也会创建实例，但在调用时会进行验证
const deepseek = DEEPSEEK_API_KEY ? new OpenAI({
  apiKey: DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com/v1',
}) : null;

// 生成网站路由
app.post('/api/generateSite', async (req, res) => {
  try {
    // 验证 API Key 和客户端
    if (!DEEPSEEK_API_KEY || !deepseek) {
      return res.status(500).json({ 
        error: '服务器未配置 DeepSeek API Key，请在 server/.env 文件中设置 DEEPSEEK_API_KEY' 
      });
    }

    const { prompt, style } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: '请提供描述信息' });
    }

    // 验证 prompt 长度
    if (prompt.length > 1000) {
      return res.status(400).json({ error: '描述信息过长，请控制在1000字符以内' });
    }

    // 构建风格提示词
    const stylePrompts = {
      '极简': 'minimalist, clean, simple design with lots of white space',
      '科技': 'tech, futuristic, modern with blue and purple gradients',
      '霓虹': 'neon, cyberpunk style with vibrant colors and glowing effects',
      '商务': 'professional, corporate, elegant design with business colors'
    };

    const styleDescription = stylePrompts[style] || stylePrompts['极简'];

    // 构建完整的提示词
    const fullPrompt = `Generate a complete, single-file HTML website based on this description: "${prompt}"

Requirements:
- Style: ${styleDescription}
- Include all HTML, CSS, and inline JavaScript in one file
- Make it visually appealing and modern
- Use Tailwind CSS via CDN for styling
- Ensure the website is responsive
- Include proper structure with <!DOCTYPE html>, <head>, and <body>
- Make it a complete, standalone HTML page that can be viewed in a browser

Return ONLY the HTML code, without any markdown formatting or code blocks.`;

    // 调用 DeepSeek API
    const completion = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are a web development expert. Generate complete HTML websites based on user descriptions. Always return valid, standalone HTML code.'
        },
        {
          role: 'user',
          content: fullPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 4000
    });

    const html = completion.choices[0]?.message?.content?.trim() || '';

    // 清理可能的 markdown 代码块标记
    let cleanHtml = html.replace(/^```html\n?/i, '').replace(/^```\n?/, '').replace(/\n?```$/g, '');

    // 确保是完整的 HTML 文档
    if (!cleanHtml.includes('<!DOCTYPE') && !cleanHtml.includes('<html')) {
      cleanHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Site</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
${cleanHtml}
</body>
</html>`;
    }

    res.json({ html: cleanHtml });
  } catch (error) {
    console.error('生成网站时出错:', error);
    
    // 更详细的错误处理
    let errorMessage = '生成失败，请重试';
    
    if (error.status === 401 || error.statusCode === 401) {
      errorMessage = 'DeepSeek API Key 无效，请检查配置';
    } else if (error.status === 429 || error.statusCode === 429) {
      errorMessage = '请求过于频繁，请稍后再试';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    res.status(error.status || error.statusCode || 500).json({ 
      error: errorMessage 
    });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    api: 'deepseek',
    hasApiKey: !!DEEPSEEK_API_KEY,
    model: DEEPSEEK_MODEL
  });
});

// API Key 验证端点（用于验证 API Key 是否有效）
app.get('/api/validate', async (req, res) => {
  if (!DEEPSEEK_API_KEY || !deepseek) {
    return res.status(400).json({ 
      valid: false, 
      error: '未配置 DeepSeek API Key' 
    });
  }

  try {
    // 发送一个最小请求来验证 API Key
    const testResponse = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [{ role: 'user', content: 'test' }],
      max_tokens: 5
    });

    res.json({ 
      valid: true, 
      message: 'DeepSeek API Key 验证成功',
      model: DEEPSEEK_MODEL
    });
  } catch (error) {
    res.status(401).json({ 
      valid: false, 
      error: 'DeepSeek API Key 验证失败: ' + (error.message || '未知错误')
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
});

