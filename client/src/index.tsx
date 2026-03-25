import React from 'react';
import ReactDOM from 'react-dom/client';
<<<<<<< Updated upstream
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
=======
import { Provider } from 'react-redux';
import { App } from './components/app/app';
import { store } from './store';
import { ErrorMessage } from './components/error-message';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <ErrorMessage />
      <App />
    </Provider>
  </React.StrictMode>
);
>>>>>>> Stashed changes
