import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles load first so component stylesheets can build on the shop tokens.
import '../../assets/drawer/base.css';
import './styles.css';
import { ShoppingCart } from './components/ShoppingCart.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShoppingCart />
  </StrictMode>
);
