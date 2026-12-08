import { useCallback, useState } from 'react';
import {
  addTodo as add,
  toggleTodo as toggle,
  removeTodo as remove,
  updateTodo as update,
  clearCompleted,
  type Todo,
} from '../todo';

export function useTodos(initialTodos: Todo[] | (() => Todo[]) = []) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  // 仅引用稳定的 setter 与模块纯函数，无闭包状态依赖。
  const addTodo = useCallback((text: string) => {
    setTodos((prev) => add(prev, text));
  }, []);
  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) => toggle(prev, id));
  }, []);
  const removeTodo = useCallback((id: number) => {
    setTodos((prev) => remove(prev, id));
  }, []);
  const editTodo = useCallback((id: number, text: string) => {
    setTodos((prev) => update(prev, id, text));
  }, []);
  const clearDone = useCallback(() => {
    setTodos((prev) => clearCompleted(prev));
  }, []);
  return { todos, addTodo, toggleTodo, removeTodo, editTodo, clearDone };
}
