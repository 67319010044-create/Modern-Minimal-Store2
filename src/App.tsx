import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { OrderProvider } from './context/OrderContext';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Tracking from './pages/Tracking';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Info from './pages/Info';

function AppContent() {
  const location = useLocation();
  const hideNavs = ['/login', '/register', '/checkout', '/product'].some(path => location.pathname.startsWith(path));

  return (
    <div className="min-h-screen bg-background-light flex flex-col">
      {!hideNavs && <Navbar />}
      <div className="flex-1 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/info/:type" element={<Info />} />
        </Routes>
      </div>
      {!hideNavs && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <FavoritesProvider>
        <CartProvider>
          <Router>
            <AppContent />
          </Router>
        </CartProvider>
      </FavoritesProvider>
    </OrderProvider>
  );
}
