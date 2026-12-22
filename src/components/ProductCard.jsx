import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image-wrap">
      <span className="category-chip">{product.category}</span>
      <button className={`wishlist-button ${isWishlisted(product.id) ? 'active' : ''}`} onClick={(event)=>{event.preventDefault();toggleWishlist(product)}} aria-label={`${isWishlisted(product.id)?'Remove':'Add'} ${product.title} ${isWishlisted(product.id)?'from':'to'} wishlist`}><Heart size={16} fill={isWishlisted(product.id)?'currentColor':'none'}/></button>
      <img src={product.image} alt={product.title} loading="lazy"/>
    </Link>
    <div className="product-info">
      <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
      <div className="rating"><Star size={14} fill="currentColor"/> {product.rating?.rate ?? '—'} <span>({product.rating?.count ?? 0} reviews)</span></div>
      <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="icon-button" onClick={() => addToCart(product)} aria-label={`Add ${product.title} to bag`}><ShoppingBag size={17}/></button></div>
    </div>
  </article>;
}