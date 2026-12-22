import { Link, NavLink } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount, wishlist } = useCart();
  return <header className="navbar">
    <div className="nav-inner">
      <Link to="/" className="brand"><span className="brand-mark"><Sparkles size={18}/></span>NYXII<span className="brand-dot">.</span></Link>
      <nav><NavLink to="/" end>Discover</NavLink><NavLink to="/wishlist" className="nav-icon-link"><Heart size={17}/> Wishlist <span className="cart-count">{wishlist.length}</span></NavLink><NavLink to="/cart" className="cart-link"><ShoppingBag size={17}/> Bag <span className="cart-count">{itemCount}</span></NavLink></nav>
    </div>
  </header>;
}