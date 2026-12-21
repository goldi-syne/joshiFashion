import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products, phone } from './data';
import { Icon } from './ui';

export function Carousel() {
  const ring = useRef(), angle = useRef(0), drag = useRef(null), moved = useRef(false), hold = useRef(false);
  useEffect(() => {
    let id;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spin = () => {
      if (!still && !hold.current && drag.current === null) angle.current += 0.12;
      if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle.current}deg)`;
      id = requestAnimationFrame(spin);
    };
    spin();
    return () => cancelAnimationFrame(id);
  }, []);
  const list = products.slice(0, 10);
  return (
    <section className="show">
      <h2>Turn the collection</h2>
      <div className="scene"
        onPointerEnter={() => (hold.current = true)}
        onPointerLeave={() => { hold.current = false; drag.current = null; }}
        onPointerDown={(e) => { drag.current = e.clientX; moved.current = false; }}
        onPointerUp={() => (drag.current = null)}
        onPointerMove={(e) => { if (drag.current === null) return; const d = e.clientX - drag.current; if (Math.abs(d) > 2) moved.current = true; angle.current += d * 0.3; drag.current = e.clientX; }}
        onClickCapture={(e) => { if (moved.current) e.preventDefault(); }}>
        <div className="ring" ref={ring}>
          {list.map((p, i) => (
            <Link draggable="false" key={p.slug} to={'/product/' + p.slug} style={{ transform: `rotateY(${i * 36}deg) translateZ(var(--r))` }}>
              <img draggable="false" src={p.images[0]} alt={p.name} />
            </Link>
          ))}
        </div>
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
