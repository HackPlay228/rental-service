import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './components/app/app';

// Убираем хеш из URL если есть
if (window.location.hash) {
  const cleanUrl = window.location.href.split('#')[0];
  window.history.replaceState(null, '', cleanUrl);
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);