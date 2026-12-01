import { useState, type FormEvent } from 'react';
import { normalizeText } from '../todo';

export interface TodoFormProps {
  onAdd: (text: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = normalizeText(text);
    if (content === null) {
      setError('请输入 1 至 200 个字符的任务，不能只输入空白。');
      return;
    }
    onAdd(content);
    setText('');
    setError('');
  }
  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="todo-input">新的待办事项</label>
      <div className="todo-controls">
        <input
          id="todo-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="输入待办事项"
          autoComplete="off"
        />
        <button type="submit">添加</button>
      </div>
      {error ? (
        <p className="todo-message" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
