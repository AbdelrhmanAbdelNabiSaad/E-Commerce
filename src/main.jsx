import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import AuthContextProvider from './Context/AuthContext.jsx';
import CartContextProvider from './Context/CartContext.jsx';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename='/E-Commerce'>
      <AuthContextProvider>
        <CartContextProvider>
          <App />
        </CartContextProvider>
      </AuthContextProvider>
    </BrowserRouter>
  </StrictMode>,
);
