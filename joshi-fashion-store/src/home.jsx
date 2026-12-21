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
