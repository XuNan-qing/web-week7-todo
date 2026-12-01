// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../src/App';

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});
afterEach(cleanup);

test('首页提供进入 Todo 的链接，导航只标记当前页面', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: '我的学习工作台' })).toBeTruthy();
  expect(screen.getByRole('link', { name: '首页' }).getAttribute('aria-current')).toBe('page');
  fireEvent.click(screen.getByRole('link', { name: '进入 Todo' }));
  expect(window.location.pathname).toBe('/todos');
  expect(screen.getByLabelText('新的待办事项')).toBeTruthy();
  expect(screen.getByRole('link', { name: '首页' }).getAttribute('aria-current')).toBeNull();
  expect(screen.getByRole('link', { name: '待办事项' }).getAttribute('aria-current')).toBe('page');
});

test('Todo 离开后从持久化恢复，主题 Provider 在跨页过程中保持', () => {
  window.history.replaceState({}, '', '/todos');
  render(<App />);
  fireEvent.change(screen.getByLabelText('新的待办事项'), { target: { value: '核验生产路由' } });
  fireEvent.click(screen.getByRole('button', { name: '添加' }));
  fireEvent.click(screen.getByRole('button', { name: '深色主题' }));
  const saved = JSON.parse(localStorage.getItem('todos') ?? '[]');
  expect(saved).toHaveLength(1);
  expect(saved[0].text).toBe('核验生产路由');
  fireEvent.click(screen.getByRole('link', { name: '首页' }));
  expect(screen.getByRole('button', { name: '深色主题' }).getAttribute('aria-pressed')).toBe(
    'true',
  );
  expect(screen.queryByText('核验生产路由')).toBeNull();
  fireEvent.click(screen.getByRole('link', { name: '待办事项' }));
  expect(screen.getByText('核验生产路由')).toBeTruthy();
  expect(screen.getByRole('button', { name: '深色主题' }).getAttribute('aria-pressed')).toBe(
    'true',
  );
});

test('直接打开 todos 和重挂载读取保存数据', () => {
  window.history.replaceState({}, '', '/todos');
  localStorage.setItem('todos', JSON.stringify([{ id: 10, text: '保存的任务', completed: true }]));
  const view = render(<App />);
  expect(screen.getByText('保存的任务').closest('li')?.classList.contains('done')).toBe(true);
  view.unmount();
  render(<App />);
  expect(screen.getByText('保存的任务')).toBeTruthy();
});

test('未知路径显示兜底页，并能返回首页', () => {
  window.history.replaceState({}, '', '/missing-week13');
  render(<App />);
  expect(screen.getByRole('heading', { name: '404 页面未找到' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: '返回首页' }));
  expect(window.location.pathname).toBe('/');
  expect(screen.getByRole('heading', { name: '我的学习工作台' })).toBeTruthy();
});
