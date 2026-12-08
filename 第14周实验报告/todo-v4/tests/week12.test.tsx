// @vitest-environment jsdom
import { StrictMode } from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { TodoApp } from '../src/components/TodoApp';

const saved = [{ id: 1, text: '测试任务', completed: false }];

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('主题按钮同步更新页面主题，保留当前任务', () => {
  localStorage.setItem('todos', JSON.stringify(saved));
  const { container } = render(<TodoApp />);
  const page = container.querySelector('.page');

  expect(page?.getAttribute('data-theme')).toBe('light');
  fireEvent.click(screen.getByRole('button', { name: '深色主题' }));
  expect(page?.getAttribute('data-theme')).toBe('dark');
  expect(screen.getByRole('button', { name: '深色主题' }).getAttribute('aria-pressed')).toBe(
    'true',
  );
  expect(screen.getByText('测试任务')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: '深色主题' }));
  expect(page?.getAttribute('data-theme')).toBe('light');
});

test('StrictMode 首次写入和重挂载均保留预存任务，切换主题不触发待办保存', () => {
  const initial = JSON.stringify(saved);
  localStorage.setItem('todos', initial);
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const view = render(
    <StrictMode>
      <TodoApp />
    </StrictMode>,
  );
  expect(screen.getByText('测试任务')).toBeTruthy();
  expect(write.mock.calls.length).toBeGreaterThan(0);
  expect(write.mock.calls.every(([key, value]) => key === 'todos' && value === initial)).toBe(true);
  const mountWrites = write.mock.calls.length;
  fireEvent.click(screen.getByRole('button', { name: '深色主题' }));
  expect(write).toHaveBeenCalledTimes(mountWrites);
  view.unmount();

  render(<TodoApp />);
  expect(screen.getByText('测试任务')).toBeTruthy();
  expect(localStorage.getItem('todos')).toBe(initial);
});
