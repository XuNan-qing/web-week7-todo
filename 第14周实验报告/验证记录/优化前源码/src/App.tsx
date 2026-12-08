import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { ThemeProvider, useTheme } from './ThemeContext';
import { HomePage } from './pages/HomePage';
import { ArchivePage } from './pages/ArchivePage';
import { TodoPage } from './pages/TodoPage';
import { NotFoundPage } from './pages/NotFoundPage';

function Navigation() {
  const { theme } = useTheme();
  return (
    <nav className="site-nav" aria-label="主导航" data-theme={theme}>
      <span className="site-brand">徐楠 · 学习工作台</span>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-current' : '')}>
        首页
      </NavLink>
      <NavLink to="/todos" className={({ isActive }) => (isActive ? 'is-current' : '')}>
        待办事项
      </NavLink>
      <NavLink to="/archive" className={({ isActive }) => (isActive ? 'is-current' : '')}>
        独立状态演示
      </NavLink>
    </nav>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
