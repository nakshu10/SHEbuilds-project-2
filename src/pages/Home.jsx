import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [recent,setRecent]=useState(()=>{
    try{return JSON.parse(localStorage.getItem('nyxii-recent'))||[];}catch{return[];}
  });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        setLoading(true); setError('');
        const [pRes, cRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products', { signal: controller.signal }),
          fetch('https://fakestoreapi.com/products/categories', { signal: controller.signal })
        ]);
        if (!pRes.ok || !cRes.ok) throw new Error('The store could not load right now. Please try again.');
        setProducts(await pRes.json()); setCategories(await cRes.json());
      } catch (err) { if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.'); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }
    load(); return () => controller.abort();
  }, []);

  const visible = useMemo(() => {
    let list = products.filter(p => (category === 'all' || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'low') list = [...list].sort((a,b) => a.price-b.price);
    if (sort === 'high') list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [products, category, search, sort]);
  const pageCount = Math.ceil(visible.length / pageSize);
  const paginated = visible.slice((page - 1) * pageSize, page * pageSize);
  useEffect(()=>setPage(1),[category,search,sort]);

  return <main>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow">THE ART OF GOOD TASTE</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Thoughtfully selected essentials, timeless pieces and everyday discoveries.</p><a href="#collection" className="hero-cta">Explore collection <ArrowUpRight size={17}/></a></div>
      <div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-stamp">CURATED<br/>FOR YOU</div><div className="hero-sun"/></div>
      <div className="hero-foot"><span>QUALITY OVER QUANTITY</span><span>EST. 2026&nbsp; · &nbsp;NYXII</span></div>
    </section>
    <section className="collection section-shell" id="collection">
      <div className="section-heading"><div><span className="eyebrow">A WORLD OF DISCOVERY</span><h2>Shop the collection</h2></div><span className="results-count">{products.length} curated finds</span></div>
      <div className="toolbar">
        <label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..."/></label>
        <div className="filter-group"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
      </div>
      {loading ? <div className="state-message"><div className="spinner"/><p>Preparing your collection...</p></div> : error ? <div className="state-message error-state"><h3>Something went wrong</h3><p>{error}</p><button className="dark-button" onClick={()=>window.location.reload()}>Try again</button></div> : visible.length ? <>
        <div className="product-grid">{paginated.map(p=><ProductCard key={p.id} product={p}/>)}</div>
        {pageCount>1 && <div className="pagination" aria-label="Product pages">
          <button onClick={()=>setPage(current=>Math.max(1,current-1))} disabled={page===1}>Previous</button>
          {Array.from({length:pageCount},(_,index)=>index+1).map(number=><button key={number} className={number===page?'active':''} onClick={()=>{setPage(number);document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}}>{number}</button>)}
          <button onClick={()=>setPage(current=>Math.min(pageCount,current+1))} disabled={page===pageCount}>Next</button>
        </div>}
      </> : <div className="state-message"><h3>No products found</h3><p>Try another search or category.</p></div>}
    </section>
    {recent.length>0 && <section className="section-shell recently-viewed"><div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recently viewed</h2></div></div><div className="recent-grid">{recent.map(product=><a className="recent-card" key={product.id} href={`/product/${product.id}`}><img src={product.image} alt={product.title}/><div><strong>{product.title}</strong><span>${product.price.toFixed(2)}</span></div></a>)}</div></section>}
  </main>;
}