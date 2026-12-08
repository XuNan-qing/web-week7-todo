import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

export function HomePage() {
  const { theme } = useTheme();
  return (
    <div className="page" data-theme={theme}>
      <header className="header">
        <div className="avatar">徐</div>
        <div className="header-info">
          <h1>我的学习工作台</h1>
          <p>记录计划，专注完成每一件小事。</p>
        </div>
        <ThemeToggle />
      </header>
      <main className="landing-main">
        <section>
          <p className="version-label">TODO V4.0 RC</p>
          <h2>从今天的计划开始</h2>
          <p>把课程作业、阅读安排和生活计划记下来，完成一项，就离目标更近一步。</p>
          <Link className="primary-link" to="/todos">
            进入 Todo
          </Link>
        </section>
        <section>
          <h2>徐楠的学习空间</h2>
          <p>在待办事项中添加、编辑和筛选任务。已保存的任务可以在下次打开时继续查看。</p>
        </section>
      </main>
      <footer className="footer">© 2026 徐楠 · 保持好奇</footer>
    </div>
  );
}
