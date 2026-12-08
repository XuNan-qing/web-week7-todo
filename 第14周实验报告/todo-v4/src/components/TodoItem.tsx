import { memo, useState, type FormEvent } from 'react';
import { normalizeText, type Todo } from '../todo';

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, text: string) => void;
}

export const TodoItem = memo(function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) {
  if (import.meta.env.DEV) console.log(`[TodoItem render] ${todo.id} ${todo.text}`);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [error, setError] = useState('');
  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = normalizeText(draft);
    if (text === null) {
      setError('编辑内容须为 1 至 200 个字符。');
      return;
    }
    onEdit(todo.id, text);
    setEditing(false);
    setError('');
  }
  return (
    <li className={todo.completed ? 'done' : ''} data-id={todo.id}>
      {editing ? (
        <form className="todo-edit" onSubmit={handleSave}>
          <label>
            编辑任务
            <input value={draft} onChange={(event) => setDraft(event.target.value)} />
          </label>
          <button type="submit">保存</button>
          <button type="button" onClick={() => setEditing(false)}>
            取消
          </button>
          {error ? <p role="alert">{error}</p> : null}
        </form>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button
              type="button"
              data-action="toggle"
              aria-label={`${todo.completed ? '取消完成' : '完成'} ${todo.text}`}
              onClick={() => onToggle(todo.id)}
            >
              {todo.completed ? '取消完成' : '完成'}
            </button>
            <button
              type="button"
              data-action="edit"
              aria-label={`编辑 ${todo.text}`}
              onClick={() => {
                setDraft(todo.text);
                setError('');
                setEditing(true);
              }}
            >
              编辑
            </button>
            <button
              type="button"
              aria-label={`删除 ${todo.text}`}
              onClick={() => onDelete(todo.id)}
            >
              删除
            </button>
          </div>
        </>
      )}
    </li>
  );
});
