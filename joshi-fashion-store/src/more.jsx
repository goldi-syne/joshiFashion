import { Link, useParams } from 'react-router-dom';
import { site, products, welcomeCode } from './data';
import { Grid } from './ui';

const pages = {
  about: ['About us', 'about%20us'],
  contact: ['Contact us', 'contact%20us'],
  privacy: ['Privacy policy', 'privacy-policy'],
  terms: ['Terms and conditions', 'terms-and-conditions'],
  shipping: ['Shipping policy', 'shipping'],
  returns: ['Returns and refunds', 'refund-and-return-policy'],
  faq: ['Frequently asked questions', null],
};

export function Info() {
  const [title, path] = pages[useParams().id] || pages.about;
  return (
    <section className="page story">
      <h1>{title}</h1>
      {title === 'Contact us' && <p><a href="mailto:support@joshifashion.com">support@joshifashion.com</a><br /><a href="tel:+919764002151">+91 9764002151</a><br />Kakdepark Tanaji Nagar, Chinchwad, Pune 411033</p>}
      {path ? <p><a className="btn" href={`${site}/${path}/`}>Read on joshifashion.com</a></p> : <p className="muted">Placeholder: add your approved questions and answers here.</p>}
    </section>
  );
}

export function Account() {
  const { tab = 'login' } = useParams();
  return (
    <section className="page story">
      <h1>My account</h1>
      <nav className="tabs">
        {[['login', 'Log in'], ['register', 'Register'], ['orders', 'Order history']].map(([k, t]) => <Link key={k} to={'/account/' + k} aria-current={tab === k ? 'page' : undefined}>{t}</Link>)}
      </nav>
      {tab === 'orders' ? <p className="muted">No orders to show. Order history needs the store backend.</p> : (
        <div className="form">
          {tab === 'register' && <input placeholder="Full name" aria-label="Full name" />}
          <input type="email" placeholder="Email" aria-label="Email" />
          <input type="password" placeholder="Password" aria-label="Password" />
          <button className="btn block" disabled>{tab === 'register' ? 'Create account' : 'Log in'}</button>
          <p className="muted">Accounts need the store backend, which isn’t connected yet.</p>
        </div>
      )}
    </section>
  );
}

export const Sale = () => (
  <section className="page">
    <h1>Sale &amp; offers</h1>
    <p className="muted">Use {welcomeCode} for ₹100 off your first order.</p>
    <Grid list={products.filter((p) => p.mrp)} />
  </section>
);
