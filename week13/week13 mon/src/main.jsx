// Entry for rebuild-app.js. The page is served as plain static files, so this is bundled
// with esbuild into one IIFE script (see the build note at the top of tailwind.css).
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
