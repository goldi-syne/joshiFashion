import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {products,cats} from './data';
import {Grid} from './ui';
import {Carousel} from './extras';
const slides=[[0,'Festive sarees and lehengas','/shop/new'],[8,'Kundan jewellery sets','/shop/jewellery'],[10,'Watches and accessories','/shop/accessories']];
const by=c=>products.filter(p=>p.cat===c);
const Row=({title,list})=><section className="panel"><h2>{title}</h2><div className="row"><Grid list={list}/></div></section>;
export default function Home(){const [i,setI]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setTimeout(()=>setI((i+1)%3),5000);return()=>clearTimeout(t)},[i]);
 const [n,title,to]=slides[i];
 return <div className="market">
 <section className="slide"><button aria-label="Previous offer" onClick={()=>setI((i+2)%3)}>‹</button><div key={i}><h1>{title}</h1><Link className="btn gold" to={to}>Shop now</Link></div><img key={n} src={products[n].images[0]} alt=""/><button aria-label="Next offer" onClick={()=>setI((i+1)%3)}>›</button></section>
 <div className="tiles">{['women','kids','jewellery','beauty'].map(c=><section className="panel" key={c}><h3>{cats[c]}</h3><div>{by(c).slice(0,4).map(p=><Link key={p.slug} to={'/product/'+p.slug}><img src={p.images[0]} alt={p.name} loading="lazy"/></Link>)}</div><Link to={'/shop/'+c}>See all</Link></section>)}</div>
 <Row title="Today’s offers" list={products.filter(p=>p.mrp&&p.price/p.mrp<=.7)}/>
 <Carousel/>
 <Row title="New arrivals" list={by('new')}/>
 <Row title="Watches, bags and jewellery" list={[...by('watches'),...by('bags'),...by('jewellery')]}/></div>}
