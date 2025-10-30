# 环境变量配置说明

## 必需配置

在 `server` 目录下创建 `.env` 文件，配置以下环境变量：

```env
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

## 可选配置

```env
DEEPSEEK_MODEL=deepseek-chat  # 模型名称，默认为 deepseek-chat
PORT=3001                      # 服务器端口，默认为 3001
```

## 获取 DeepSeek API Key

1. 访问 [DeepSeek 平台](https://platform.deepseek.com)
2. 注册并登录账号
3. 进入 API Keys 页面
4. 创建新的 API Key
5. 复制 API Key 到 `.env` 文件中

## 验证配置

启动服务器后，可以通过以下方式验证：

1. **健康检查**：访问 `http://localhost:3001/api/health`
   - 查看 `hasApiKey` 字段确认是否已配置 API Key

2. **API Key 验证**：访问 `http://localhost:3001/api/validate`
   - 返回 `valid: true` 表示 API Key 有效
   - 返回错误信息表示需要检查 API Key

## 安全提示

⚠️ **重要**：
- 不要将 `.env` 文件提交到版本控制系统（Git）
- 生产环境中使用安全的环境变量管理工具
- 定期轮换 API Key
- 设置 API 使用限额以避免意外费用

