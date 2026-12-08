import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import '../style.css';

// body 仅用于 React 挂载，业务组件不读取或手动修改 DOM。
createRoot(document.body).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
