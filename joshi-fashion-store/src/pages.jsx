import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { products, cats, types, site, discount } from './data';
import { Grid, Price, useStore, rs, Icon } from './ui';

const PRICES = [
  ['u500', 'Under ₹500', (p) => p < 500],
  ['500-1000', '₹500 – ₹1,000', (p) => p >= 500 && p <= 1000],
  ['1000-2000', '₹1,000 – ₹2,000', (p) => p > 1000 && p <= 2000],
  ['2000+', 'Above ₹2,000', (p) => p > 2000],
];
const DISCOUNTS = [10, 30, 50];
const SORTS = [
  ['new', "What's new"],
  ['disc', 'Better discount'],
  ['low', 'Price: low to high'],
  ['high', 'Price: high to low'],
];
const QUICK = [
  ['Under ₹999', { maxPrice: 999 }],
  ['Sarees', { type: 'saree' }],
  ['Lehenga Choli', { type: 'lehenga' }],
  ['40%+ off', { disc: 40 }],
];
const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function inDept(p, cat) {
  if (cat === 'all') return true;
  if (cat === 'accessories') return ['watches', 'bags', 'jewellery'].includes(p.cat);
  return p.cat === cat;
}

function Banners() {
  return (
    <section className="banners">
      <Link to="/new-arrival" className="banner-main">
        <span className="banner-media"><img className="media-bg" src={products[0].images[0]} alt="" aria-hidden="true" /><img className="media-img" src={products[0].images[0]} alt="" /></span>
        <div>
          <span className="pill dark">Just dropped</span>
          <h1>Stylish &amp; Trendy New Arrivals</h1>
          <p>Wedding &amp; winter edit: sarees, lehengas and more</p>
          <span className="btn">Shop now →</span>
        </div>
      </Link>
      <Link to="/new-arrival?type=saree" className="banner-side gold">
        <span className="banner-media"><img className="media-bg" src={products[12].images[0]} alt="" aria-hidden="true" /><img className="media-img" src={products[12].images[0]} alt="" /></span>
        <div><small>SAREES</small><strong>From ₹599</strong></div>
      </Link>
      <Link to="/new-arrival?type=lehenga" className="banner-side blue">
        <span className="banner-media"><img className="media-bg" src={products[6].images[0]} alt="" aria-hidden="true" /><img className="media-img" src={products[6].images[0]} alt="" /></span>
        <div><small>LEHENGA CHOLI</small><strong>Festive picks</strong></div>
      </Link>
    </section>
  );
}

function TypeCircles({ pool, active, pick }) {
  const present = Object.keys(types).filter((t) => pool.some((p) => p.type === t));
  if (present.length < 2) return null;
  return (
    <nav className="circles" aria-label="Shop by type">
      <button className={!active.length ? 'on' : ''} onClick={() => pick(null)}>
        <span className="circle all"><Icon.star size={26} /></span>All
      </button>
      {present.map((t) => {
        const img = pool.find((p) => p.type === t).images[0];
        return (
          <button key={t} className={active.includes(t) ? 'on' : ''} aria-pressed={active.includes(t)} onClick={() => pick(t)}>
            <span className="circle"><img src={img} alt="" loading="lazy" /></span>{types[t]}
          </button>
        );
      })}
    </nav>
  );
}

export function Shop({ cat: catProp }) {
  const params = useParams();
  const cat = catProp || params.cat || 'all';
  const [search] = useSearchParams();
  const [q, setQ] = useState(search.get('q') || '');
  const [sel, setSel] = useState(search.get('type') ? [search.get('type')] : []);
  const [prices, setPrices] = useState([]);
  const [maxPrice, setMaxPrice] = useState(null);
  const [disc, setDisc] = useState(0);
  const [fabrics, setFabrics] = useState([]);
  const [sort, setSort] = useState('new');
  const [n, setN] = useState(12);
  const [drawer, setDrawer] = useState(false);

  const pool = useMemo(() => products.filter((p) => inDept(p, cat)), [cat]);
  const fabricList = [...new Set(pool.map((p) => p.fabric).filter(Boolean))].sort();

  let list = pool.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase()) &&
    (!sel.length || sel.includes(p.type)) &&
    (!prices.length || PRICES.some(([k, , f]) => prices.includes(k) && f(p.price))) &&
    (maxPrice == null || p.price <= maxPrice) &&
    discount(p) >= disc &&
    (!fabrics.length || fabrics.includes(p.fabric)));
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'disc') list = [...list].sort((a, b) => discount(b) - discount(a));

  const chips = [
    ...sel.map((t) => [types[t], () => setSel(sel.filter((x) => x !== t))]),
    ...prices.map((k) => [PRICES.find((x) => x[0] === k)[1], () => setPrices(prices.filter((x) => x !== k))]),
    ...(maxPrice ? [[`Under ${rs(maxPrice + 1)}`, () => setMaxPrice(null)]] : []),
    ...(disc ? [[`${disc}%+ off`, () => setDisc(0)]] : []),
    ...fabrics.map((f) => [f, () => setFabrics(fabrics.filter((x) => x !== f))]),
    ...(q ? [[`“${q}”`, () => setQ('')]] : []),
  ];
  const clear = () => { setSel([]); setPrices([]); setMaxPrice(null); setDisc(0); setFabrics([]); setQ(''); };
  const quick = (f) => {
    if (f.type) setSel(toggleIn(sel, f.type));
    if (f.maxPrice) setMaxPrice(maxPrice === f.maxPrice ? null : f.maxPrice);
    if (f.disc) setDisc(disc === f.disc ? 0 : f.disc);
  };
  const quickOn = (f) => (f.type && sel.includes(f.type)) || (f.maxPrice && maxPrice === f.maxPrice) || (f.disc && disc === f.disc);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  const title = cats[cat] || 'All products';
  const isNew = cat === 'new';

  return (
    <>
      {isNew && <Banners />}
      <TypeCircles pool={pool} active={sel} pick={(t) => (t ? setSel(toggleIn(sel, t)) : setSel([]))} />
      <section className="listing">
        <div className="list-head">
          <div>
            <p className="crumbs"><Link to="/">Home</Link> / <strong>{title}</strong></p>
            <h2>{title} <span>– {list.length} {list.length === 1 ? 'item' : 'items'}</span></h2>
          </div>
          <label className="sort">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
            </select>
          </label>
        </div>

        <div className="list-body">
          <aside className={'filters' + (drawer ? ' open' : '')} aria-label="Filters">
            <div className="filters-head">
              <strong>FILTERS</strong>
              <button className="link" onClick={clear}>CLEAR ALL</button>
              <button className="icon-btn only-mobile" aria-label="Close filters" onClick={() => setDrawer(false)}><Icon.close /></button>
            </div>
            <div className="filters-scroll">
              <fieldset>
                <legend>Department</legend>
                {Object.entries({ all: 'All products', ...cats }).map(([k, v]) => (
                  <Link key={k} className="dept" to={k === 'new' ? '/new-arrival' : '/shop/' + k} aria-current={k === cat ? 'page' : undefined}>{v}</Link>
                ))}
              </fieldset>
              {Object.keys(types).some((t) => pool.some((p) => p.type === t)) && (
                <fieldset>
                  <legend>Type</legend>
                  {Object.entries(types).filter(([t]) => pool.some((p) => p.type === t)).map(([t, label]) => (
                    <label key={t} className="check"><input type="checkbox" checked={sel.includes(t)} onChange={() => setSel(toggleIn(sel, t))} /> {label}
                      <span className="count">{pool.filter((p) => p.type === t).length}</span></label>
                  ))}
                </fieldset>
              )}
              <fieldset>
                <legend>Price</legend>
                {PRICES.map(([k, label, f]) => {
                  const c = pool.filter((p) => f(p.price)).length;
                  return <label key={k} className={'check' + (c ? '' : ' dim')}><input type="checkbox" disabled={!c} checked={prices.includes(k)} onChange={() => setPrices(toggleIn(prices, k))} /> {label}<span className="count">{c}</span></label>;
                })}
              </fieldset>
              <fieldset>
                <legend>Discount</legend>
                {[0, ...DISCOUNTS].map((d) => (
                  <label key={d} className="check"><input type="radio" name="disc" checked={disc === d} onChange={() => setDisc(d)} /> {d ? `${d}% and above` : 'Any'}</label>
                ))}
              </fieldset>
              {fabricList.length > 1 && (
                <fieldset>
                  <legend>Fabric</legend>
                  {fabricList.map((f) => (
                    <label key={f} className="check"><input type="checkbox" checked={fabrics.includes(f)} onChange={() => setFabrics(toggleIn(fabrics, f))} /> {f}</label>
                  ))}
                </fieldset>
              )}
            </div>
            <div className="filters-foot only-mobile">
              <button className="btn block" onClick={() => setDrawer(false)}>Show {list.length} results</button>
            </div>
          </aside>
          {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}

          <div className="list-main">
            <div className="pills">
              <label className="name-filter"><Icon.search size={16} /><span className="sr">Filter by name</span>
                <input placeholder="Filter by name" value={q} onChange={(e) => setQ(e.target.value)} /></label>
              {QUICK.map(([t, f]) => (
                <button key={t} className={'pill' + (quickOn(f) ? ' on' : '')} aria-pressed={!!quickOn(f)} onClick={() => quick(f)}>{t}</button>
              ))}
            </div>
            {chips.length > 0 && (
              <div className="chips" aria-label="Applied filters">
                {chips.map(([t, rm]) => <button key={t} className="chip" onClick={rm} aria-label={'Remove filter ' + t}>{t} <Icon.close size={14} /></button>)}
                <button className="link" onClick={clear}>Clear all</button>
              </div>
            )}

            {list.length ? (
              <>
                <Grid list={list.slice(0, n)} offerAt={isNew ? 4 : undefined} />
                <div className="more">
                  <span>You've viewed {Math.min(n, list.length)} of {list.length} products</span>
                  <div className="bar"><i style={{ width: (Math.min(n, list.length) / list.length) * 100 + '%' }} /></div>
                  {list.length > n && <button className="btn outline" onClick={() => setN(n + 12)}>Load more products</button>}
                </div>
              </>
            ) : (
              <div className="empty"><h3>No products match these filters</h3><p>Try removing a filter.</p><button className="btn" onClick={clear}>Clear all filters</button></div>
            )}
          </div>
        </div>
      </section>

      <div className="mobile-bar only-mobile">
        <label><Icon.sort size={18} /><span className="sr">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
            {SORTS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </label>
        <button onClick={() => setDrawer(true)}><Icon.filter size={18} /> FILTER {chips.length > 0 && <b>{chips.length}</b>}</button>
      </div>
    </>
  );
}

export function Product() {
  const { slug } = useParams();
  const { cart, wish, setQty, toggle } = useStore();
  const [n, setN] = useState(1);
  const [img, setImg] = useState(0);
  const p = products.find((x) => x.slug === slug);
  if (!p) return <section className="page"><h1>Product not found</h1><Link className="btn" to="/new-arrival">Browse new arrivals</Link></section>;
  const add = () => setQty(slug, (cart[slug] || 0) + n);
  const related = products.filter((x) => x !== p && (x.type ? x.type === p.type : x.cat === p.cat)).slice(0, 8);
  return (
    <>
      <section className="pdp">
        <div className="gallery">
          <div className="thumbs">{p.images.map((s, i) => <button key={s} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={'View image ' + (i + 1)}><img src={s} alt="" /></button>)}</div>
          <img className="main-img" src={p.images[img] || p.images[0]} alt={p.name} />
        </div>
        <div className="pdp-info">
          <p className="crumbs"><Link to="/">Home</Link> / <Link to={p.cat === 'new' ? '/new-arrival' : '/shop/' + p.cat}>{cats[p.cat]}</Link></p>
          {p.cat === 'new' && <span className="tag inline">NEW ARRIVAL</span>}
          <h1>{p.name}</h1>
          <Price p={p} big />
          <p className="muted">Inclusive of all taxes · Free delivery on prepaid orders</p>
          {p.fabric && <p><strong>Fabric:</strong> {p.fabric}</p>}
          <p className="muted">Check sizes, colours and the full description on the <a href={`${site}/product/${slug}/`}>current product page</a>.</p>
          {!p.from && (
            <div className="qty-row">
              <label>Qty <input type="number" min="1" value={n} onChange={(e) => setN(Math.max(1, +e.target.value || 1))} /></label>
              <button className="btn big" onClick={add}><Icon.bag size={20} /> Add to bag</button>
              <Link className="btn outline big" to="/checkout" onClick={add}>Buy now</Link>
            </div>
          )}
          {cart[slug] && <p role="status" className="ok">{cart[slug]} in your bag. <Link to="/cart">View bag</Link></p>}
          <button className="btn ghost" onClick={() => toggle(slug)}><Icon.heart size={18} fill={wish[slug] ? 'currentColor' : 'none'} /> {wish[slug] ? 'Saved to wishlist' : 'Save to wishlist'}</button>
          <ul className="perks"><li><Icon.truck size={20} /> Free shipping on prepaid orders</li><li><Icon.gift size={20} /> ₹100 off your first order</li><li><Icon.undo size={20} /> <Link to="/info/returns">Easy returns</Link></li></ul>
        </div>
      </section>
      {related.length > 0 && <section className="page"><h2>You may also like</h2><div className="row"><Grid list={related} /></div></section>}
    </>
  );
}

export function Cart({ checkout }) {
  const { cart, setQty } = useStore();
  const items = products.filter((p) => cart[p.slug]);
  const total = items.reduce((s, p) => s + p.price * cart[p.slug], 0);
  const mrp = items.reduce((s, p) => s + (p.mrp || p.price) * cart[p.slug], 0);
  return (
    <section className="page cart">
      <h1>{checkout ? 'Checkout' : 'Your bag'}</h1>
      {!items.length ? (
        <div className="empty"><h3>Your bag is empty</h3><Link className="btn" to="/new-arrival">Shop new arrivals</Link></div>
      ) : (
        <div className="cart-grid">
          <div>
            {items.map((p) => (
              <div className="line" key={p.slug}>
                <img src={p.images[0]} alt="" />
                <div><Link to={'/product/' + p.slug}>{p.name}</Link><Price p={p} /></div>
                <input aria-label={'Quantity of ' + p.name} type="number" min="1" value={cart[p.slug]} onChange={(e) => setQty(p.slug, Math.max(1, +e.target.value || 1))} />
                <button className="link" onClick={() => setQty(p.slug, 0)}>Remove</button>
              </div>
            ))}
            {checkout && (
              <div className="form">
                {['Full name', 'Email', 'Phone', 'Address', 'City', 'PIN code'].map((f) => <input key={f} placeholder={f} aria-label={f} />)}
                <p className="muted">Online payment isn’t connected in this prototype, so no order can be placed here.</p>
              </div>
            )}
          </div>
          <aside className="summary">
            <h3>Price details</h3>
            <p><span>Total MRP</span><span>{rs(mrp)}</span></p>
            <p className="ok"><span>Discount on MRP</span><span>−{rs(mrp - total)}</span></p>
            <p><span>Shipping</span><span>Free on prepaid</span></p>
            <p className="total"><span>Total</span><span>{rs(total)}</span></p>
            {checkout ? <button className="btn block big" disabled>Place order</button> : <Link className="btn block big" to="/checkout">Proceed to checkout</Link>}
          </aside>
        </div>
      )}
    </section>
  );
}

export function Wishlist() {
  const { wish } = useStore();
  const l = products.filter((p) => wish[p.slug]);
  return (
    <section className="page">
      <h1>Wishlist <span className="muted">({l.length})</span></h1>
      {l.length ? <Grid list={l} /> : <div className="empty"><h3>Nothing saved yet</h3><p>Tap the heart on any product to save it here.</p><Link className="btn" to="/new-arrival">Find something you like</Link></div>}
    </section>
  );
}
