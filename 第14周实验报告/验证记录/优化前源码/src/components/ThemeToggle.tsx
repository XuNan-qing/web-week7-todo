import { useTheme } from '../ThemeContext';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={theme === 'dark'}
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    >
      深色主题
    </button>
  );
}
