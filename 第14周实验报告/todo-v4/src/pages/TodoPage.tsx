import { useEffect, useMemo, useState } from 'react';
import { loadTodos, type Todo } from '../todo';
import { useTodos } from '../hooks/useTodos';
import { useTheme } from '../ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';

type Filter = 'all' | 'active' | 'done';
const TODO_STORAGE_KEY = 'todos';

function readSavedTodos(): Todo[] {
  try {
    return loadTodos(localStorage.getItem(TODO_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function TodoPage() {
  const { theme } = useTheme();
  const {
    todos,
    addTodo: handleAdd,
    toggleTodo: handleToggle,
    removeTodo: handleDelete,
    editTodo: handleEdit,
    clearDone,
  } = useTodos(readSavedTodos);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
      setStorageError('');
    } catch {
      setStorageError('保存失败，当前更改只保留在本次页面中。');
    }
    // 在提交后的 effect 中打印快照，避免把旧闭包误认为新 State。
    if (import.meta.env.DEV) console.log('todos = ' + JSON.stringify(todos));
  }, [todos]);

  const shown = useMemo(
    () =>
      todos.filter(
        (todo) =>
          (filter === 'all' || (filter === 'done' ? todo.completed : !todo.completed)) &&
          todo.text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
      ),
    [todos, filter, query],
  );
  const completed = todos.filter((todo) => todo.completed).length;
  return (
    <div className="page" data-theme={theme}>
      <header className="header">
        <div className="avatar">徐</div>
        <div className="header-info">
          <h1>徐楠</h1>
          <p>前端开发 / 内容创作者</p>
        </div>
        <ThemeToggle />
      </header>
      <main className="main">
        <section className="intro">
          <h2>个人介绍</h2>
          <p>喜欢用简洁代码构建有温度的页面，目前专注于交互设计与性能优化。</p>
        </section>
        <section className="skills">
          <h2>技能</h2>
          <div className="skill-list">
            {['HTML / CSS', 'JavaScript', 'React', 'Vue', 'Git', 'Figma'].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
        <section className="works">
          <h2>作品展示</h2>
          <p>个人博客页面、响应式网页设计、React Todo 组件重构。</p>
        </section>
        <section className="todo">
          <h2>
            Todo 列表 <small>V4.0</small>
          </h2>
          <TodoForm onAdd={handleAdd} />
          <label htmlFor="todo-search">筛选关键词</label>
          <input
            id="todo-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div id="todo-filters" aria-label="任务筛选">
            {(
              [
                ['all', '全部'],
                ['active', '未完成'],
                ['done', '已完成'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                className={filter === value ? 'is-active' : ''}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
            <button type="button" onClick={clearDone}>
              清除已完成
            </button>
          </div>
          <p className="todo-summary">
            共 {todos.length} 项 · 未完成 {todos.length - completed} 项 · 已完成 {completed} 项
          </p>
          <p className="todo-message" role="status">
            {storageError}
          </p>
          <TodoList
            todos={shown}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </section>
      </main>
      <footer className="footer">© 2026 徐楠 · 保持好奇</footer>
    </div>
  );
}
