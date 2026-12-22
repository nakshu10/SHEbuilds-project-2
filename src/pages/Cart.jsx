import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, itemCount } = useCart();
  const [coupon,setCoupon]=useState('');
  const [discountApplied,setDiscountApplied]=useState(false);
  const [couponMessage,setCouponMessage]=useState('');
  const applyCoupon=()=>{
    if(coupon.trim().toUpperCase()==='NYXII10'){setDiscountApplied(true);setCouponMessage('NYXII10 applied — 10% off');}
    else {setDiscountApplied(false);setCouponMessage('Invalid coupon code');}
  };
  const discount=discountApplied ? total*.10 : 0;
  const grandTotal=Math.max(0,total-discount);
  return <main className="section-shell cart-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> Continue shopping</Link><div className="section-heading cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag</h1></div><span className="results-count">{itemCount} items</span></div>
    {!cart.length ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={30}/></div><h2>Your bag is waiting</h2><p>Looks like you haven't found your favourites yet.</p><Link to="/" className="dark-button">Explore collection</Link></div> :
    <div className="cart-layout"><div className="cart-items">{cart.map(item=><article className="cart-item" key={item.id}><Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt={item.title}/></Link><div className="cart-item-info"><span className="eyebrow">{item.category}</span><Link to={`/product/${item.id}`} className="cart-title">{item.title}</Link><strong>${item.price.toFixed(2)}</strong><div className="quantity-control"><button onClick={()=>updateQuantity(item.id,item.quantity-1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>updateQuantity(item.id,item.quantity+1)} aria-label="Increase quantity"><Plus size={14}/></button></div></div><div className="cart-item-end"><strong>${(item.price*item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={()=>removeFromCart(item.id)} aria-label="Remove item"><Trash2 size={17}/></button></div></article>)}</div><aside className="order-summary"><span className="eyebrow">SUMMARY</span><h2>Order details</h2><div className="coupon-box"><input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder="Coupon code"/><button onClick={applyCoupon}>Apply</button></div>{couponMessage&&<p className={`coupon-message ${discount?'success':''}`}>{couponMessage}</p>}<div className="summary-line"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>{discount>0&&<div className="summary-line"><span>Discount</span><strong>-${discount.toFixed(2)}</strong></div>}<div className="summary-line"><span>Shipping</span><strong className="free-text">Complimentary</strong></div><div className="summary-line total-line"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div><p className="summary-note">Shipping and taxes calculated at checkout.</p><button className="dark-button checkout-button" onClick={()=>alert('Thank you! Checkout is a demo feature.')}>Continue to checkout</button></aside></div>}
  </main>;
}