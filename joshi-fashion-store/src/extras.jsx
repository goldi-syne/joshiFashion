import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products, phone, types, discount } from './data';
import { Icon, useStore, rs } from './ui';

/* ---------- "The Festive Edit" cover-flow showcase ----------
   Centre card faces the viewer; neighbours tilt away in 3D. Follows
   Baymard's carousel guidance: big visible prev/next buttons, dots, swipe,
   keyboard arrows, real-text product info, autoplay on desktop only, paused
   on hover/focus, stopped for good after any manual change, and never when
   the visitor prefers reduced motion. */
const SPAN = 2; // cards shown on each side of the centre
export function Carousel() {
  const list = products.filter((p) => p.cat === 'new').slice(0, 10);
  const { cart, setQty } = useStore();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const [hold, setHold] = useState(false);
  const drag = useRef(null);
  const n = list.length;
  const go = (k, manual = true) => { setI(((k % n) + n) % n); if (manual) setAuto(false); };

  useEffect(() => {
    const desktop = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    setAuto(desktop && !still.matches);
    const off = () => still.matches && setAuto(false);
    still.addEventListener?.('change', off);
    return () => still.removeEventListener?.('change', off);
  }, []);
  useEffect(() => {
    if (!auto || hold) return;
    const t = setTimeout(() => go(i + 1, false), 6000);
    return () => clearTimeout(t);
  }, [auto, hold, i]);

  const p = list[i];
  const off = discount(p);
  const offset = (k) => { let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };

  return (
    <section className="showcase" aria-roledescription="carousel" aria-labelledby="showcase-title"
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="showcase-head">
        <div>
          <span className="eyebrow">The festive edit</span>
          <h2 id="showcase-title">Turn the collection</h2>
          <p>Swipe, drag or use the arrows to explore this season’s new arrivals.</p>
        </div>
        <div className="showcase-ctrl">
          <span className="count" aria-hidden="true"><b>{String(i + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
          {auto !== null && (
            <button className="round ghosted" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause slideshow' : 'Play slideshow'}>
              {auto ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
            </button>
          )}
          <button className="round" onClick={() => go(i - 1)} aria-label="Previous product"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button className="round" onClick={() => go(i + 1)} aria-label="Next product"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>

      <div className="stage" tabIndex={0} aria-label="Products, use left and right arrow keys"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } }}
        onPointerDown={(e) => { drag.current = e.clientX; }}
        onPointerUp={(e) => { if (drag.current === null) return; const d = e.clientX - drag.current; drag.current = null; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); }}
        onPointerCancel={() => { drag.current = null; }}>
        <ul className="deck">
          {list.map((x, k) => {
            const d = offset(k);
            const a = Math.abs(d);
            const style = { '--d': d, '--a': a, zIndex: 20 - a, opacity: a > SPAN ? 0 : 1, pointerEvents: a > SPAN ? 'none' : undefined };
            return (
              <li key={x.slug} className={'deck-card' + (d === 0 ? ' active' : '')} style={style} aria-hidden={d !== 0}>
                {d === 0
                  ? <Link to={'/product/' + x.slug} draggable="false" aria-label={'View ' + x.name}><img src={x.images[0]} alt={x.name} draggable="false" /></Link>
                  : <button tabIndex={-1} onClick={() => go(k)} aria-label={'Show ' + x.name}><img src={x.images[0]} alt="" draggable="false" loading="lazy" /></button>}
              </li>
            );
          })}
        </ul>
        <div className="floor" aria-hidden="true" />
      </div>

      <div className="showcase-info" key={p.slug} aria-live="polite">
        <span className="card-type">{types[p.type] || 'New arrival'}</span>
        <h3>{p.name}</h3>
        <p className="price"><strong>{rs(p.price)}</strong>{p.mrp && <s>{rs(p.mrp)}</s>}{off > 0 && <span className="off">{off}% off</span>}</p>
        <div className="showcase-btns">
          <Link className="btn light" to={'/product/' + p.slug}>View product</Link>
          {p.from
            ? <Link className="btn" to={'/product/' + p.slug}>View options</Link>
            : <button className="btn" onClick={() => setQty(p.slug, (cart[p.slug] || 0) + 1)}>{cart[p.slug] ? `In bag (${cart[p.slug]}) · Add more` : 'Add to bag'}</button>}
        </div>
      </div>

      <div className="showcase-dots" role="group" aria-label="Choose a product">
        {list.map((x, k) => <button key={x.slug} aria-label={`Product ${k + 1}: ${x.name}`} aria-current={k === i} onClick={() => go(k)} />)}
      </div>
    </section>
  );
}

export function Search({ compact }) {
  const go = useNavigate();
  const [q, setQ] = useState('');
  return (
    <form className={'search' + (compact ? ' compact' : '')} role="search" onSubmit={(e) => { e.preventDefault(); go('/shop/all?q=' + encodeURIComponent(q)); }}>
      <Icon.search size={18} />
      <input type="search" aria-label="Search products" placeholder="Search for sarees, lehengas, kurta sets and more" value={q} onChange={(e) => setQ(e.target.value)} />
    </form>
  );
}

export const Floating = () => (
  <a className="float-wa" href={'https://wa.me/' + phone} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
    <Icon.chat size={26} />
  </a>
);
