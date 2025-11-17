import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';
import ScrollToTop from './components/ScrollToTop';
import SocialFloating from './components/SocialFloating';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
      <SocialFloating />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#f5f1ea',
            color: '#443930',
            fontFamily: 'Montserrat, sans-serif',
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
);
