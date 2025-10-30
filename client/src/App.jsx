import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import JSZip from 'jszip';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('极简');
  const [html, setHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const styles = ['极简', '科技', '霓虹', '商务'];

  // 生成网站
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('请输入描述信息');
      return;
    }

    setLoading(true);
    setError('');
    setHtml('');

    try {
      const response = await axios.post(`${API_URL}/api/generateSite`, {
        prompt: prompt.trim(),
        style: style
      });

      if (response.data.html) {
        setHtml(response.data.html);
      } else {
        setError(response.data.error || '生成失败，请重试');
      }
    } catch (err) {
      console.error('生成错误:', err);
      setError(err.response?.data?.error || '生成失败，请检查网络连接');
    } finally {
      setLoading(false);
    }
  };

  // 在新标签页打开生成的网站
  const handleOpenInNewTab = () => {
    if (!html) return;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    // 延迟释放 URL，确保新标签页能正确加载
    setTimeout(() => URL.revokeObjectURL(url), 100);
  };

  // 下载 ZIP
  const handleDownloadZip = async () => {
    if (!html) return;

    try {
      const zip = new JSZip();
      zip.file('index.html', html);
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'generated-site.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('下载失败:', err);
      setError('下载失败，请重试');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 animate-gradient bg-[length:200%_200%]">
      {/* 标题栏 */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/30 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
            PromptSite 🪄
          </h1>
          <p className="text-gray-300 mt-2">一句话生成网页 Demo</p>
        </div>
      </motion.header>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-8">
        {/* 输入区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20 shadow-2xl"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-white/90 font-medium mb-2">
                描述您想要的网站
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="例如：我想做一个摄影展示网站"
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent resize-none"
                rows="3"
                disabled={loading}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-white/90 font-medium mb-2">
                  风格选择
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                  disabled={loading}
                >
                  {styles.map((s) => (
                    <option key={s} value={s} className="bg-gray-800">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim()}
                  className="w-full sm:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 active:scale-95"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      生成中...
                    </span>
                  ) : (
                    '生成网站'
                  )}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200"
              >
                {error}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 结果展示区 */}
        <AnimatePresence>
          {html && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl mb-6"
            >
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h2 className="text-2xl font-semibold text-white">网站预览</h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleOpenInNewTab}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-lg hover:shadow-blue-500/50 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    在新标签页打开
                  </button>
                  <button
                    onClick={handleDownloadZip}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold hover:from-green-600 hover:to-teal-600 transition-all duration-200 shadow-lg hover:shadow-green-500/50 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    下载 ZIP
                  </button>
                </div>
              </div>
              
              {/* 实时预览 */}
              <div className="bg-white rounded-lg overflow-hidden border border-white/20 h-[calc(100vh-400px)] min-h-[600px]">
                <iframe
                  srcDoc={html}
                  className="w-full h-full border-0"
                  title="Generated Site Preview"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;

