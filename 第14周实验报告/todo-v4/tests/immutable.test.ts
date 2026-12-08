import { expect, test } from 'vitest';
import {
  addTodo,
  toggleTodo,
  updateTodo,
  removeTodo,
  clearCompleted,
  type Todo,
} from '../src/todo';

// 任一函数修改原数组或原对象都会使这些测试失败。
const frozen = (): Todo[] =>
  Object.freeze([
    Object.freeze({ id: 1, text: '任务A', completed: false }),
    Object.freeze({ id: 2, text: '任务B', completed: true }),
  ]) as unknown as Todo[];

test('添加返回新数组且不改冻结的原状态', () => {
  const before = frozen();
  const next = addTodo(before, '  任务C  ');
  expect(next).toEqual([
    { id: 1, text: '任务A', completed: false },
    { id: 2, text: '任务B', completed: true },
    { id: 3, text: '任务C', completed: false },
  ]);
  expect(before).toHaveLength(2);
});

test('切换复制目标对象并保留原状态', () => {
  const before = frozen();
  const next = toggleTodo(before, 1);
  expect(next[0]).toEqual({ id: 1, text: '任务A', completed: true });
  expect(next[0]).not.toBe(before[0]);
  expect(before[0]?.completed).toBe(false);
  expect(next[1]).toBe(before[1]);
});

test('编辑不改变原对象且保留完成状态', () => {
  const before = frozen();
  expect(updateTodo(before, 2, ' 新文本 ')[1]).toEqual({ id: 2, text: '新文本', completed: true });
  expect(before[1]?.text).toBe('任务B');
});

test('删除和清理不会修改冻结数组', () => {
  const before = frozen();
  expect(removeTodo(before, 1)).toEqual([{ id: 2, text: '任务B', completed: true }]);
  expect(clearCompleted(before)).toEqual([{ id: 1, text: '任务A', completed: false }]);
  expect(before).toHaveLength(2);
});
