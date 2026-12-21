import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import { Store, useStore, Icon, Logo } from './ui';
import { Search, Floating } from './extras';
import Home from './home';
import { Info, Account, Sale } from './more';
import { Shop, Product, Cart, Wishlist } from './pages';
import { welcomeCode, phone } from './data';
import './styles.css';

const NAV = [
  ['/new-arrival', 'New Arrival'],
  ['/shop/women', 'Women'],
  ['/shop/kids', 'Kids'],
  ['/shop/beauty', 'Beauty'],
  ['/shop/jewellery', 'Jewellery'],
  ['/shop/accessories', 'Other'],
  ['/sale', 'Sale'],
];
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/official.joshi.fashion'],
  ['Facebook', 'https://www.facebook.com/share/AWsgypwidWEQJ6HE/'],
  ['YouTube', 'https://youtube.com/@joshifashion'],
  ['X', 'https://x.com/JoshiFashionPUN'],
  ['LinkedIn', 'https://www.linkedin.com/in/joshi-fashion-95621a358/'],
];
const MARKETS = [
  ['Amazon', 'https://www.amazon.in/storefront?me=A2NRASXLHSTO4I'],
  ['Meesho', 'https://www.meesho.com/MSJOSHIFASHION'],
];

function App() {
  const { pathname } = useLocation();
  const { cart, wish } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); scrollTo(0, 0); }, [pathname]);
  const bag = Object.values(cart).reduce((a, b) => a + b, 0);
  const saved = Object.keys(wish).length;
  const Badge = ({ n }) => (n ? <span className="badge">{n}</span> : null);

  return (
    <>
      <div className="announce">
        <div className="wrap">
          <span>Free shipping on all prepaid orders</span>
          <span>New here? Get <strong>flat ₹100 off</strong> your first order · Code <strong>{welcomeCode}</strong></span>
          <span className="hide-sm">Also on Amazon · Flipkart · Meesho</span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap head-row">
          <button className="icon-btn menu" aria-expanded={open} aria-controls="main-nav" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <Icon.close /> : <Icon.menu />}</button>
          <Link to="/" className="logo" aria-label="Joshi Fashion home"><Logo /></Link>
          <nav id="main-nav" className={'main-nav' + (open ? ' open' : '')} aria-label="Main">
            {NAV.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
          </nav>
          <Search />
          <div className="tools">
            <NavLink to="/account" className="tool hide-sm"><Icon.user /><span>Profile</span></NavLink>
            <NavLink to="/wishlist" className="tool"><Icon.heart /><span>Wishlist</span><Badge n={saved} /></NavLink>
            <NavLink to="/cart" className="tool"><Icon.bag /><span>Bag</span><Badge n={bag} /></NavLink>
          </div>
        </div>
      </header>

      <motion.main key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new-arrival" element={<Shop cat="new" key="new" />} />
          <Route path="/shop/:cat" element={<Shop key={pathname} />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/info/:id" element={<Info />} />
          <Route path="/account/:tab?" element={<Account />} />
          <Route path="/product/:slug" element={<Product key={pathname} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Cart checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="*" element={<section className="page empty"><h1>Page not found</h1><Link className="btn" to="/new-arrival">Shop new arrivals</Link></section>} />
        </Routes>
      </motion.main>

      <section className="trust">
        <div className="wrap">
          <div><span><Icon.truck /></span><p><strong>Free shipping</strong>On prepaid orders</p></div>
          <div><span><Icon.gift /></span><p><strong>₹100 off first order</strong>Code {welcomeCode}</p></div>
          <div><span><Icon.undo /></span><p><strong>Easy returns</strong><Link to="/info/returns">See refund policy</Link></p></div>
          <div><span><Icon.chat /></span><p><strong>WhatsApp support</strong><a href={'https://wa.me/' + phone}>Help with size &amp; orders</a></p></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap foot-grid">
          <div>
            <p className="foot-logo"><Logo light size={44} /><span className="sr">Joshi Fashion</span></p>
            <p>Trendy, affordable ethnic wear and accessories for women who love to express their style.</p>
            <p className="socials">{SOCIAL.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noreferrer">{t}</a>)}</p>
          </div>
          <div>
            <h4>Shop</h4>
            {NAV.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}
          </div>
          <div>
            <h4>Help</h4>
            {[['about', 'About us'], ['contact', 'Contact'], ['faq', 'FAQ'], ['shipping', 'Shipping policy'], ['returns', 'Refund & returns'], ['privacy', 'Privacy policy'], ['terms', 'Terms & conditions']].map(([k, t]) => <Link key={k} to={'/info/' + k}>{t}</Link>)}
          </div>
          <div>
            <h4>Contact</h4>
            <p>Warehouse, shipping &amp; returns: Kakdepark Tanaji Nagar, Chinchwad, Pune 411033</p>
            <p>Registered office: Plot No. 512 Santoshi Mata Colony, Near Shivaji Nagar, Karanja Lad, Dist. Washim 444105</p>
            <p><a href="mailto:support@joshifashion.com">support@joshifashion.com</a><br /><a href="tel:+919764002151">+91 9764002151</a></p>
            <p>Also on {MARKETS.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noreferrer">{t}</a>)} and Flipkart</p>
          </div>
        </div>
        <div className="wrap copy">© {new Date().getFullYear()} Joshi Fashion. All rights reserved. · <a href="https://joshifashion.com/sitemap/">Sitemap</a></div>
      </footer>

      <Floating />

      <nav className="app-nav only-mobile" aria-label="App">
        <NavLink to="/" end><Icon.home /><span>Home</span></NavLink>
        <NavLink to="/shop/all"><Icon.grid /><span>Categories</span></NavLink>
        <NavLink to="/new-arrival"><Icon.star /><span>New</span></NavLink>
        <NavLink to="/wishlist"><Icon.heart /><span>Wishlist</span><Badge n={saved} /></NavLink>
        <NavLink to="/cart"><Icon.bag /><span>Bag</span><Badge n={bag} /></NavLink>
      </nav>
    </>
  );
}

// Hash routing for static previews (VITE_HASH_ROUTER=1), normal routing on the real site.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')).render(
  <Router><Store><MotionConfig reducedMotion="user"><App /></MotionConfig></Store></Router>
);
