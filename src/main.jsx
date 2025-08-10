// index.jsx or main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './Routers/App'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App/>
  </StrictMode>
);