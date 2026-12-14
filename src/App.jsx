import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, MessageCircle, Menu, X, MapPin, Phone, Zap, Cable, Headphones, ShieldCheck, BatteryCharging, Smartphone, Plus, Minus, Trash2 } from 'lucide-react';

const SHOP = {
  name: 'India Mobile Fbg',
  phone: '7004877330',
  address: 'Fancy Market, Kanya Madhya Vidyalay se paschim, Forbesganj'
};

const categories = [
  { name: 'All Products', icon: ShoppingBag },
  { name: 'Chargers', icon: Zap },
  { name: 'Data Cables', icon: Cable },
  { name: 'Earphones', icon: Headphones },
  { name: 'Batteries', icon: BatteryCharging },
  { name: 'Mobile Accessories', icon: Smartphone }
];

// Add your real products and prices here, or connect the secure admin database in the next setup step.
const products = [
  { id: 1, name: 'Fast Mobile Charger', category: 'Chargers', icon: Zap, note: 'Fast charging options' },
  { id: 2, name: 'USB Data Cable', category: 'Data Cables', icon: Cable, note: 'Multiple models available' },
  { id: 3, name: 'Wired Earphone', category: 'Earphones', icon: Headphones, note: 'Clear sound' },
  { id: 4, name: 'Mobile Battery', category: 'Batteries', icon: BatteryCharging, note: 'Model-wise availability' },
  { id: 5, name: 'Tempered Glass', category: 'Mobile Accessories', icon: ShieldCheck, note: 'For different phone models' },
  { id: 6, name: 'Mobile Accessories', category: 'Mobile Accessories', icon: Smartphone, note: 'Ask us for availability' }
];

function App() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(() => products.filter((p) => {
    const categoryMatch = activeCategory === 'All Products' || p.category === activeCategory;
    const searchMatch = (p.name + ' ' + p.category + ' ' + p.note).toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const addToCart = (product) => setCart((old) => {
    const found = old.find((item) => item.id === product.id);
    return found ? old.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...old, { ...product, qty: 1 }];
  });
  const changeQty = (id, delta) => setCart((old) => old.map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item).filter((item) => item.qty > 0));
  const orderOnWhatsApp = () => {
    const lines = cart.map((item) => `• ${item.name} — Qty: ${item.qty}`).join('\n');
    const message = `Namaste ${SHOP.name}! Mujhe ye products order karne hain:\n\n${lines}\n\nKripya price aur availability confirm karein.\nName:\nAddress:`;
    window.open(`https://wa.me/91${SHOP.phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  const generalWhatsApp = () => window.open(`https://wa.me/91${SHOP.phone}?text=${encodeURIComponent('Namaste India Mobile Fbg! Mujhe products ki jankari chahiye.')}`, '_blank', 'noopener,noreferrer');

  return (
    <div className="site-shell">
      <div className="top-strip">Forbesganj ki apni mobile accessories shop <span>•</span> WhatsApp par order karein</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="India Mobile Fbg home">
          <span className="brand-mark"><Smartphone size={24} /></span>
          <span><strong>INDIA MOBILE FBG</strong><small>Mobile Accessories Store</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="icon-btn cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart"><ShoppingBag size={20}/><span>{cartCount}</span></button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot"/> YOUR LOCAL MOBILE ACCESSORIES STORE</div>
            <h1>Smart accessories.<br/><em>Better everyday.</em></h1>
            <p>Charger, data cable, earphone, battery aur mobile accessories — apni zaroorat ka product humse poochhein.</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#products">Explore Products <span>↗</span></a>
              <button className="secondary-btn" onClick={generalWhatsApp}><MessageCircle size={18}/> WhatsApp Us</button>
            </div>
            <div className="hero-trust"><span><ShieldCheck size={16}/> Local shop support</span><span><Zap size={16}/> Quick response</span></div>
          </div>
          <div className="hero-art" aria-label="Mobile accessories illustration">
            <div className="glow"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="phone-visual"><div className="phone-screen"><span className="screen-logo">IM</span><b>POWER<br/>YOUR DAY</b><small>INDIA MOBILE FBG</small></div><div className="phone-camera"/></div>
            <div className="float-card charger-card"><Zap size={23}/><span>FAST<br/>CHARGING</span></div>
            <div className="float-card cable-card"><Cable size={24}/><span>DATA<br/>CABLES</span></div>
            <div className="spark spark-one">✦</div><div className="spark spark-two">✧</div>
          </div>
        </section>

        <section className="benefits">
          <div><span className="benefit-icon"><ShieldCheck/></span><span><b>Shop Support</b><small>Local customer care</small></span></div>
          <div><span className="benefit-icon"><Zap/></span><span><b>Multiple Choices</b><small>Products for your needs</small></span></div>
          <div><span className="benefit-icon"><MessageCircle/></span><span><b>Easy Ordering</b><small>Order directly on WhatsApp</small></span></div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading"><div><span className="eyebrow">FIND WHAT YOU NEED</span><h2>Explore our products</h2><p>Product ka rate aur stock WhatsApp par confirm karein.</p></div>
            <label className="search-box"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
          </div>
          <div className="category-row">{categories.map(({name, icon: Icon}) => <button key={name} className={activeCategory === name ? 'category-chip active' : 'category-chip'} onClick={() => setActiveCategory(name)}><Icon size={16}/>{name}</button>)}</div>
          <div className="product-grid">
            {visibleProducts.map((product) => { const Icon = product.icon; return <article className="product-card" key={product.id}>
              <div className="product-art"><span className="product-symbol"><Icon size={42}/></span><span className="stock-tag">Ask availability</span></div>
              <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><p>{product.note}</p><div className="product-bottom"><span className="price-text">Price on request</span><button className="add-btn" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><Plus size={18}/></button></div></div>
            </article>})}
          </div>
          {visibleProducts.length === 0 && <div className="empty-state">Koi product nahi mila. Dusra naam search karein.</div>}
          <p className="catalog-note">Yeh starting catalogue hai. Actual product photos, rates aur stock admin setup ke baad add honge.</p>
        </section>

        <section className="about-section" id="about"><div className="about-icon"><Smartphone size={34}/></div><div><span className="eyebrow">ABOUT OUR STORE</span><h2>India Mobile Fbg</h2><p>Forbesganj mein aapki mobile accessories shop. Product ki availability, model compatibility aur current price ke liye humse seedha sampark karein.</p></div><button className="secondary-btn dark" onClick={generalWhatsApp}><MessageCircle size={18}/> Chat with us</button></section>
      </main>

      <footer id="contact"><div className="footer-main"><div className="footer-brand"><strong>INDIA MOBILE FBG</strong><p>Mobile Accessories Store</p><span>Smart accessories. Better everyday.</span></div><div className="footer-contact"><b>Visit or contact us</b><p><MapPin size={16}/>{SHOP.address}</p><p><Phone size={16}/>+91 {SHOP.phone}</p><button onClick={generalWhatsApp}><MessageCircle size={16}/> WhatsApp Order</button></div></div><div className="copyright">© {new Date().getFullYear()} India Mobile Fbg. All rights reserved. <span>indiamobilefbg.in</span></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><div><small>YOUR SELECTION</small><h2>Shopping list ({cartCount})</h2></div><button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
        {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={42}/><h3>Your list is empty</h3><p>Products add karke WhatsApp par enquiry bhejein.</p><button className="primary-btn" onClick={() => {setCartOpen(false); document.getElementById('products')?.scrollIntoView({behavior:'smooth'});}}>Browse products</button></div> :
        <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><div className="cart-item-icon"><item.icon size={22}/></div><div className="cart-item-detail"><b>{item.name}</b><small>Price on request</small><div className="qty-control"><button onClick={() => changeQty(item.id,-1)}><Minus size={14}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id,1)}><Plus size={14}/></button></div></div><button className="remove-btn" onClick={() => setCart((old) => old.filter((p) => p.id !== item.id))} aria-label="Remove item"><Trash2 size={17}/></button></div>)}</div><div className="drawer-bottom"><p>Final price aur stock WhatsApp par confirm hoga.</p><button className="whatsapp-checkout" onClick={orderOnWhatsApp}><MessageCircle size={19}/> Send order on WhatsApp</button></div></>}
      </aside></div>}
      <button className="floating-wa" onClick={generalWhatsApp} aria-label="Chat on WhatsApp"><MessageCircle size={23}/><span>WhatsApp</span></button>
    </div>
  );
}

export default App;