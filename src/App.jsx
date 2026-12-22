import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import NotFound from './pages/NotFound';
import Wishlist from './pages/Wishlist';

export default function App(){
  return <>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/product/:id" element={<ProductDetails/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/wishlist" element={<Wishlist/>}/>
    <Route path="*" element={<NotFound/>}/>
    </Routes>
    <footer className="footer">
      <span className="footer-brand">NYXII<span>.</span>
      </span><span>Curious finds. Elevated living.</span>
      <span>© 2026 NYXII</span>
      </footer></>;
}