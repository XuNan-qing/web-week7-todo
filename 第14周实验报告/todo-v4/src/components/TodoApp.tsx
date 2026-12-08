// 保留 W12 测试和独立使用入口，路由入口改用 App。
import { ThemeProvider } from '../ThemeContext';
import { TodoPage } from '../pages/TodoPage';

export function TodoApp() {
  return (
    <ThemeProvider>
      <TodoPage />
    </ThemeProvider>
  );
}
