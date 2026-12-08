import { useTodos } from '../hooks/useTodos';
import { useTheme } from '../ThemeContext';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';

export function ArchivePage() {
  const { theme } = useTheme();
  const { todos, addTodo, toggleTodo, removeTodo, editTodo } = useTodos([]);
  return (
    <main className="route-page" data-theme={theme}>
      <h1>ArchivePage 独立状态演示</h1>
      <p>本页只使用内存中的演示任务，离开页面后清空。</p>
      <TodoForm onAdd={addTodo} />
      <p>本页共 {todos.length} 项</p>
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} onEdit={editTodo} />
    </main>
  );
}
