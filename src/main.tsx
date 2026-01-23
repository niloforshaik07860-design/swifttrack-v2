import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/app/App.tsx'
import '@/styles/index.css'

// Suppress console errors in production (optional)
if (import.meta.env.PROD) {
  console.error = (...args: any[]) => {
    // Only log critical errors, suppress network errors
    const errorStr = args.join(' ');
    if (!errorStr.includes('Failed to fetch') && !errorStr.includes('NetworkError')) {
      // eslint-disable-next-line no-console
      console.warn('[Error suppressed]:', ...args);
    }
  };
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)