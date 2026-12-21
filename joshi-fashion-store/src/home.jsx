import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products, cats, discount } from './data';
import { Grid } from './ui';
import { Carousel } from './extras';

const slides = [
  [0, 'Festive sarees & lehengas', 'New arrivals for the wedding season', '/new-arrival'],
  [24, 'Kundan jewellery sets', 'Statement pieces from ₹399', '/shop/jewellery'],
  [26, 'Watches & accessories', 'Finish every look', '/shop/accessories'],
];
const by = (c) => products.filter((p) => p.cat === c);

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
  const [n, title, sub, to] = slides[i];
  return (
    <>
      <section className="hero-slide">
        <div key={i} className="hero-copy">
          <span className="pill dark">Joshi Fashion</span>
          <h1>{title}</h1>
          <p>{sub}</p>
          <Link className="btn big" to={to}>Shop now →</Link>
        </div>
        <img key={n} src={products[n].images[0]} alt="" />
        <div className="dots">
          {slides.map((s, k) => <button key={k} aria-label={'Show offer ' + (k + 1)} aria-current={k === i} onClick={() => setI(k)} />)}
        </div>
      </section>

      <section className="page tiles">
        {['new', 'women', 'kids', 'jewellery'].map((c) => (
          <Link key={c} to={c === 'new' ? '/new-arrival' : '/shop/' + c} className="tile">
            <div>{by(c).slice(0, 4).map((p) => <img key={p.slug} src={p.images[0]} alt="" loading="lazy" />)}</div>
            <strong>{cats[c]}</strong><span>Shop now →</span>
          </Link>
        ))}
      </section>

      <Row title="New arrivals" list={by('new').slice(0, 10)} to="/new-arrival" />
      <Row title="Today’s offers" list={products.filter((p) => discount(p) >= 40)} to="/sale" />
      <Carousel />
      <Row title="Watches, bags and jewellery" list={[...by('watches'), ...by('bags'), ...by('jewellery')]} to="/shop/accessories" />
    </>
  );
}
