// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { TodoApp } from '../src/components/TodoApp';

afterEach(cleanup);
beforeEach(() => localStorage.clear());

function add(text: string) {
  fireEvent.change(screen.getByLabelText('新的待办事项'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: '添加' }));
}

test('添加后清空受控输入，切换和删除更新页面', () => {
  render(<TodoApp />);
  add('任务A');
  expect((screen.getByLabelText('新的待办事项') as HTMLInputElement).value).toBe('');
  expect(screen.getByText('任务A').closest('li')?.classList.contains('done')).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: '完成 任务A' }));
  expect(screen.getByText('任务A').closest('li')?.classList.contains('done')).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: '删除 任务A' }));
  expect(screen.queryByText('任务A')).toBeNull();
});

test('空白不入库，重复文本以不同ID独立操作', () => {
  render(<TodoApp />);
  add('   ');
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  add('任务A');
  add('任务A');
  fireEvent.click(screen.getAllByRole('button', { name: '删除 任务A' })[0]!);
  expect(screen.getAllByText('任务A')).toHaveLength(1);
});

test('快速连续添加不会丢失任务，HTML作为文本呈现', () => {
  const { container } = render(<TodoApp />);
  add('第一项');
  add('<img src=x onerror=alert(1)>');
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(container.querySelector('img')).toBeNull();
  expect(screen.getByText('<img src=x onerror=alert(1)>')).toBeTruthy();
});

test('编辑后筛选保持正确，刷新可恢复保存结果', () => {
  const view = render(<TodoApp />);
  add('任务A');
  fireEvent.click(screen.getByRole('button', { name: '编辑 任务A' }));
  fireEvent.change(screen.getByLabelText('编辑任务'), { target: { value: '更新任务' } });
  fireEvent.click(screen.getByRole('button', { name: '保存' }));
  fireEvent.click(screen.getByRole('button', { name: '完成 更新任务' }));
  fireEvent.click(screen.getByRole('button', { name: '未完成' }));
  expect(screen.queryByText('更新任务')).toBeNull();
  view.unmount();
  render(<TodoApp />);
  expect(screen.getByText('更新任务').closest('li')?.classList.contains('done')).toBe(true);
});
