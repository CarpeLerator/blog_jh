import { useState } from 'react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
                我的博客
              </a>
            </div>

            {/* 桌面端导航链接 */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-600 hover:text-blue-600 transition-colors">首页</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">关于</a>
              <a href="#blog" className="text-gray-600 hover:text-blue-600 transition-colors">博客</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">联系</a>
            </div>

            {/* 移动端菜单按钮 */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-600 hover:text-blue-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 移动端下拉菜单 */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">首页</a>
              <a href="#about" className="block px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">关于</a>
              <a href="#blog" className="block px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">博客</a>
              <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">联系</a>
            </div>
          </div>
        )}
      </nav>

      {/* 主视觉区域 - Hero Section */}
      <section id="home" className="flex-grow flex items-center justify-center py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              B
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            欢迎来到我的博客
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            这里记录我的学习历程，分享技术与思考。
            希望能与你一起探索前端开发的魅力！
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#blog" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md">
              阅读博客
            </a>
            <a href="#about" className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              了解更多
            </a>
          </div>
        </div>
      </section>

      {/* 关于部分 */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">关于我</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8">
              <div className="text-6xl">👨‍💻</div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">前端开发者</h3>
              <p className="text-gray-600 mb-4">
                你好！我是一名热爱技术的前端开发者，专注于 React、Vue 等现代前端框架。
                我喜欢探索新技术，追求优雅的代码和出色的用户体验。
              </p>
              <p className="text-gray-600">
                在这个博客中，我会分享我的学习笔记、项目经验和技术思考。
                很高兴认识你！
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 博客文章预览 */}
      <section id="blog" className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">最新文章</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* 文章卡片 1 */}
            <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
              <span className="text-sm text-blue-600 font-medium">React</span>
              <h3 className="text-xl font-semibold text-gray-800 mt-2 mb-3">
                React Hooks 入门指南
              </h3>
              <p className="text-gray-600 mb-4">
                深入浅出讲解 React Hooks 的使用方法，让你快速掌握函数组件的状态管理...
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>2024年1月15日</span>
                <span className="text-blue-600 hover:text-blue-700 cursor-pointer">阅读全文 →</span>
              </div>
            </article>

            {/* 文章卡片 2 */}
            <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
              <span className="text-sm text-blue-600 font-medium">CSS</span>
              <h3 className="text-xl font-semibold text-gray-800 mt-2 mb-3">
                Tailwind CSS 实战技巧
              </h3>
              <p className="text-gray-600 mb-4">
                分享我在项目中使用 Tailwind CSS 的最佳实践，让你的样式代码更简洁...
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>2024年1月10日</span>
                <span className="text-blue-600 hover:text-blue-700 cursor-pointer">阅读全文 →</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 联系部分 */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">联系我</h2>
          <p className="text-gray-600 mb-8">
            有问题或建议？请随时与我联系！
          </p>
          <div className="flex justify-center gap-6">
            <a href="mailto:example@email.com" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              邮件
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 我的个人博客. 保留所有权利。
          </p>
          <p className="text-gray-500 text-sm mt-2">
            用 ❤️ 打造
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
