import { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { types, discount, welcomeCode } from './data';

const Ctx = createContext();
export const useStore = () => useContext(Ctx);
const load = (k) => {
  try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; }
};

export function Store({ children }) {
  const [cart, setCart] = useState(() => load('cart'));
  const [wish, setWish] = useState(() => load('wish'));
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
      localStorage.setItem('wish', JSON.stringify(wish));
    } catch { /* storage unavailable */ }
  }, [cart, wish]);
  const setQty = (s, q) => setCart((c) => { const n = { ...c, [s]: q }; if (q < 1) delete n[s]; return n; });
  const toggle = (s) => setWish((w) => { const n = { ...w, [s]: !w[s] }; if (!n[s]) delete n[s]; return n; });
  return <Ctx.Provider value={{ cart, wish, setQty, toggle }}>{children}</Ctx.Provider>;
}

export const rs = (n) => '₹' + n.toLocaleString('en-IN');

export function Price({ p, big }) {
  const off = discount(p);
  return (
    <p className={'price' + (big ? ' big' : '')}>
      <strong>{p.from && 'From '}{rs(p.price)}</strong>
      {p.mrp && <s>{rs(p.mrp)}</s>}
      {off > 0 && <span className="off">{off}% off</span>}
    </p>
  );
}

/* ---------- brand logo: "joshi" signature wordmark ---------- */
// The i is a dotless ı with a pink diamond as its dot. Everything is sized in em,
// so set font-size (or the size prop) to scale the whole logo.
export function Logo({ light, compact, size }) {
  return (
    <span className={'brand' + (light ? ' light' : '') + (compact ? ' compact' : '')} style={size ? { fontSize: size } : undefined} aria-hidden="true">
      <span className="brand-word">josh<span className="brand-i">ı<i /></span></span>
      {!compact && <span className="brand-sub">FASHION</span>}
    </span>
  );
}

/* ---------- icons (inline stroke SVG) ---------- */
const I = ({ d, fill = 'none', size = 22, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);
export const Icon = {
  heart: (p) => <I {...p} d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  bag: (p) => <I {...p}><path d="M5 8h14l-1 12H6z" /><path d="M9 8a3 3 0 0 1 6 0" /></I>,
  user: (p) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></I>,
  search: (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>,
  menu: (p) => <I {...p} d="M4 7h16M4 12h16M4 17h16" />,
  close: (p) => <I {...p} d="M6 6l12 12M18 6 6 18" />,
  home: (p) => <I {...p} d="M4 11l8-7 8 7v9H4z" />,
  grid: (p) => <I {...p}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></I>,
  star: (p) => <I {...p} d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />,
  chat: (p) => <I {...p} d="M4 20l1.3-3.8A8 8 0 1 1 8 19z" />,
  filter: (p) => <I {...p} d="M4 6h16M7 12h10M10 18h4" />,
  sort: (p) => <I {...p} d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4" />,
  truck: (p) => <I {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></I>,
  gift: (p) => <I {...p} d="M20 12v8H4v-8M2 8h20v4H2zM12 8v12M12 8S10 3 7 4s0 4 5 4zm0 0s2-5 5-4 0 4-5 4z" />,
  undo: (p) => <I {...p} d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" />,
};

/* ---------- product card ---------- */
export function Card({ p, i = 0 }) {
  const { cart, wish, setQty, toggle } = useStore();
  const saved = !!wish[p.slug];
  const inCart = cart[p.slug];
  return (
    <motion.article className="card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }}>
      <div className="card-media">
        <Link to={'/product/' + p.slug} className="card-img" tabIndex={-1} aria-hidden="true">
          <img src={p.images[0]} alt="" loading="lazy" />
          {p.images[1] && <img className="alt-img" src={p.images[1]} alt="" loading="lazy" />}
        </Link>
        {p.cat === 'new' && <span className="tag">NEW</span>}
        <button className={'wish' + (saved ? ' on' : '')} aria-pressed={saved} aria-label={(saved ? 'Remove ' : 'Save ') + p.name + (saved ? ' from wishlist' : ' to wishlist')} onClick={() => toggle(p.slug)}>
          <span><Icon.heart size={18} fill={saved ? 'currentColor' : 'none'} /></span>
        </button>
        <div className="card-hover">
          {p.from
            ? <Link className="btn block" to={'/product/' + p.slug}>View options</Link>
            : <button className="btn block" onClick={() => setQty(p.slug, (inCart || 0) + 1)}>{inCart ? `In bag (${inCart}) · Add more` : 'Add to bag'}</button>}
        </div>
      </div>
      <Link to={'/product/' + p.slug} className="card-body">
        {p.type && <span className="card-type">{types[p.type]}</span>}
        <h3>{p.name}</h3>
        <Price p={p} />
        <span className="ship">Free delivery on prepaid</span>
      </Link>
    </motion.article>
  );
}

export function OfferTile() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(welcomeCode); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <div className="offer-tile">
      <div>
        <span className="eyebrow">First order offer</span>
        <strong>Flat ₹100 off</strong>
        <p>On your first order, plus free shipping when you pay online.</p>
      </div>
      <div>
        <div className="code">{welcomeCode}</div>
        <button className="btn light block" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button>
      </div>
    </div>
  );
}

export function Grid({ list, offerAt }) {
  const items = list.map((p, i) => <Card key={p.slug} p={p} i={i} />);
  if (offerAt != null && list.length > offerAt) items.splice(offerAt, 0, <OfferTile key="offer" />);
  return <div className="grid">{items}</div>;
}
