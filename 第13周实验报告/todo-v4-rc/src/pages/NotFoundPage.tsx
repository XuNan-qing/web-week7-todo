import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

export function NotFoundPage() {
  const { theme } = useTheme();
  return (
    <div className="page" data-theme={theme}>
      <header className="header">
        <div className="header-info">
          <h1>404 页面未找到</h1>
          <p>这个地址暂时没有对应的页面。</p>
        </div>
        <ThemeToggle />
      </header>
      <main className="landing-main">
        <section>
          <h2>回到熟悉的地方</h2>
          <p>可以返回首页，或继续整理你的待办事项。</p>
          <div className="page-links">
            <Link className="primary-link" to="/">
              返回首页
            </Link>
            <Link to="/todos">查看待办事项</Link>
          </div>
        </section>
      </main>
      <footer className="footer">© 2026 徐楠 · 保持好奇</footer>
    </div>
  );
}
