// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../src/App';
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/todos');
});
afterEach(cleanup);
test('ArchivePage 独立保存内存任务，不读取或覆盖 TodoPage 存储', () => {
  localStorage.setItem('todos', JSON.stringify([{ id: 1, text: '任务A', completed: false }]));
  window.history.replaceState({}, '', '/archive');
  render(<App />);
  expect(screen.queryByRole('heading', { name: 'ArchivePage 独立状态演示' })).toBeTruthy();
  expect(screen.queryByText('任务A')).toBeNull();
  fireEvent.change(screen.getByLabelText('新的待办事项'), { target: { value: '任务B' } });
  fireEvent.click(screen.getByRole('button', { name: '添加' }));
  expect(screen.getByText('任务B')).toBeTruthy();
  expect(localStorage.getItem('todos')).toBe('[{"id":1,"text":"任务A","completed":false}]');
  fireEvent.click(screen.getByRole('link', { name: '待办事项' }));
  expect(screen.getByText('任务A')).toBeTruthy();
  expect(screen.queryByText('任务B')).toBeNull();
  fireEvent.click(screen.getByRole('link', { name: '独立状态演示' }));
  expect(screen.queryByText('任务B')).toBeNull();
});
test('关键词筛选与状态筛选组合，不改写已保存任务', () => {
  localStorage.setItem(
    'todos',
    JSON.stringify([
      { id: 1, text: '完成报告', completed: false },
      { id: 2, text: '检查截图', completed: true },
    ]),
  );
  render(<App />);
  expect(screen.queryByLabelText('筛选关键词')).toBeTruthy();
  fireEvent.change(screen.getByLabelText('筛选关键词'), { target: { value: '报告' } });
  expect(screen.getByText('完成报告')).toBeTruthy();
  expect(screen.queryByText('检查截图')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: '已完成' }));
  expect(screen.queryByText('完成报告')).toBeNull();
  expect(JSON.parse(localStorage.getItem('todos') ?? '[]')).toHaveLength(2);
});

test('页面输入未改变任务内容时，TodoItem 不重复执行渲染', () => {
  localStorage.setItem('todos', JSON.stringify([{ id: 1, text: 'abcde任务', completed: false }]));
  const spy = vi.spyOn(console, 'log');
  render(<App />);
  spy.mockClear();
  fireEvent.change(screen.getByLabelText('筛选关键词'), { target: { value: 'abc' } });
  expect(screen.getByText('abcde任务')).toBeTruthy();
  const renders = spy.mock.calls.filter(([text]) => String(text).startsWith('[TodoItem render]'));
  spy.mockRestore();
  expect(renders).toHaveLength(0);
});
