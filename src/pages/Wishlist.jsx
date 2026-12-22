import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlist } = useCart();
  return <main className="section-shell cart-page">
    <div className="section-heading cart-heading"><div><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist</h1></div><span className="results-count">{wishlist.length} items</span></div>
    {!wishlist.length ? <div className="empty-cart"><div className="empty-icon"><Heart size={30}/></div><h2>No favourites yet</h2><p>Tap the heart on products you would love to keep close.</p><Link to="/" className="dark-button">Explore collection</Link></div> : <div className="product-grid">{wishlist.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
  </main>;
}
