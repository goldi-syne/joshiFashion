import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products, cats, discount } from './data';
import { Grid } from './ui';
import { Carousel } from './extras';

// [product index, title, subtitle, link, panel colour matched to the photo, optional photo focus point]
const slides = [
  [0, 'Festive sarees & lehengas', 'New arrivals for the wedding season', '/new-arrival', '#F7E1EA'],
  [24, 'Kundan jewellery sets', 'Statement pieces from ₹399', '/shop/jewellery', '#F4E6D4'],
  [4, 'Anarkali & gown sets', 'Embroidered festive looks from ₹1,399', '/new-arrival?type=anarkali', '#EEEDE2', 'center 18%'],
];
const by = (c) => products.filter((p) => p.cat === c);

// Category tiles on the home page. Each shows up to 4 photos; a category with
// fewer products also uses their extra photos, and Women's Wear also draws
// from women's new arrivals, so every tile looks full.
const TILES = [
  { cat: 'new', title: cats.new, to: '/new-arrival' },
  { cat: 'women', title: cats.women, to: '/shop/women' },
  { cat: 'kids', title: cats.kids, to: '/shop/kids' },
  { cat: 'jewellery', title: cats.jewellery, to: '/shop/jewellery' },
];
function tilePics(cat) {
  let pool = by(cat);
  if (cat === 'women') pool = [...pool, ...products.filter((p) => p.cat === 'new' && ['lehenga', 'anarkali', 'kurta'].includes(p.type)).reverse()];
  if (cat === 'new') pool = pool.filter((p) => ['saree', 'lehenga', 'anarkali', 'kurta'].includes(p.type));
  const firsts = pool.map((p) => p.images[0]);
  const extras = pool.flatMap((p) => p.images.slice(1));
  return [...new Set([...firsts, ...extras])].slice(0, 4);
}

const Row = ({ title, list, to }) => (
  <section className="page">
    <div className="row-head"><h2>{title}</h2>{to && <Link to={to} className="link">View all →</Link>}</div>
    <div className="row"><Grid list={list} /></div>
  </section>
);

export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i]);
  const [n, title, sub, to, tint, focus] = slides[i];
  return (
    <>
      <div className="hero-wrap">
        <section className="hero-slide" style={{ background: tint }} aria-roledescription="carousel" aria-label="Offers">
          <img key={'img-' + n} className="hero-img" src={products[n].images[0]} alt="" style={focus ? { objectPosition: focus } : undefined} />
          <div key={'copy-' + i} className="hero-copy">
            <span className="pill dark">Joshi Fashion</span>
            <h1>{title}</h1>
            <p>{sub}</p>
            <Link className="btn big" to={to}>Shop now →</Link>
          </div>
          <div className="dots">
            {slides.map((s, k) => <button key={k} aria-label={'Show offer ' + (k + 1)} aria-current={k === i} onClick={() => setI(k)} />)}
          </div>
        </section>
      </div>

      <section className="page tiles">
        {TILES.map(({ cat, title, to }) => {
          const pics = tilePics(cat);
          return (
            <Link key={cat} to={to} className="tile">
              <div className={'tile-pics n' + pics.length}>
                {pics.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
              </div>
              <strong>{title}</strong><span>Shop now →</span>
            </Link>
          );
        })}
      </section>

      <Row title="New arrivals" list={by('new').slice(0, 10)} to="/new-arrival" />
      <Row title="Today’s offers" list={products.filter((p) => discount(p) >= 40)} to="/sale" />
      <Carousel />
      <Row title="Watches, bags and jewellery" list={[...by('watches'), ...by('bags'), ...by('jewellery')]} to="/shop/accessories" />
    </>
  );
}
