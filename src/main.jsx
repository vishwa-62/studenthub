import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { StudentProvider } from './context/StudentContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ThemeProvider>
        <StudentProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </StudentProvider>
      </ThemeProvider>
    </HashRouter>
  </StrictMode>,
);
