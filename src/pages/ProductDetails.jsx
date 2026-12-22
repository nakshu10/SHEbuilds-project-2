import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams(); const { addToCart } = useCart();
  const [product, setProduct] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://fakestoreapi.com/products/${id}`, { signal: controller.signal })
      .then(r=>{if(!r.ok) throw new Error('Product not found'); return r.json();})
      .then(product=>{
        setProduct(product);
        try {
          const saved=JSON.parse(localStorage.getItem('nyxii-recent')) || [];
          const recent=[product,...saved.filter(item=>item.id!==product.id)].slice(0,4);
          localStorage.setItem('nyxii-recent',JSON.stringify(recent));
        } catch {}
      }).catch(e=>{if(e.name!=='AbortError')setError(e.message);})
      .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  }, [id]);
  if (loading) return <div className="state-message page-state"><div className="spinner"/><p>Loading product...</p></div>;
  if (error || !product) return <div className="state-message page-state"><h2>Product unavailable</h2><Link className="text-link" to="/">Back to collection</Link></div>;
  return <main className="section-shell detail-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to collection</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.title}/></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><div className="rating detail-rating"><Star size={16} fill="currentColor"/> {product.rating?.rate} <span>· {product.rating?.count} reviews</span></div><div className="detail-price">${product.price.toFixed(2)}</div><p className="detail-description">{product.description}</p><button className="dark-button add-large" onClick={()=>addToCart(product)}><ShoppingBag size={18}/> Add to bag</button><div className="trust-note"><ShieldCheck size={18}/> A considered choice, made simple.</div></div></div></main>;
}