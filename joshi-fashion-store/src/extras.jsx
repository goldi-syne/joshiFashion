import {useEffect,useRef,useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {products,cats} from './data';
import {Price,useStore} from './ui';
export function Carousel(){const ring=useRef(),angle=useRef(0),drag=useRef(null),moved=useRef(false),hold=useRef(false);
 useEffect(()=>{let id;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;const spin=()=>{if(!still&&!hold.current&&drag.current===null)angle.current+=.12;if(ring.current)ring.current.style.transform=`translateZ(calc(var(--r) * -1)) rotateY(${angle.current}deg)`;id=requestAnimationFrame(spin)};spin();return()=>cancelAnimationFrame(id)},[]);
 const list=products.slice(0,10);
 return <section className="show"><h2>Turn the collection</h2><div className="scene" onPointerEnter={()=>hold.current=true} onPointerLeave={()=>{hold.current=false;drag.current=null}}
 onPointerDown={e=>{drag.current=e.clientX;moved.current=false}} onPointerUp={()=>drag.current=null} onPointerMove={e=>{if(drag.current===null)return;const d=e.clientX-drag.current;if(Math.abs(d)>2)moved.current=true;angle.current+=d*.3;drag.current=e.clientX}}
 onClickCapture={e=>{if(moved.current)e.preventDefault()}}>
 <div className="ring" ref={ring}>{list.map((p,i)=><Link draggable="false" key={p.slug} to={'/product/'+p.slug} style={{transform:`rotateY(${i*36}deg) translateZ(var(--r))`}}><img draggable="false" src={p.images[0]} alt={p.name}/></Link>)}</div></div></section>}
export function QuickView({p,close}){const {cart,setQty}=useStore(),ref=useRef();useEffect(()=>ref.current.showModal(),[]);
 return <dialog ref={ref} onClose={close}><img src={p.images[0]} alt={p.name}/><div><h3>{p.name}</h3><Price p={p}/>
 {!p.from&&<p><button className="btn" onClick={()=>setQty(p.slug,(cart[p.slug]||0)+1)}>Add to cart</button> {cart[p.slug]&&<span role="status">{cart[p.slug]} in cart</span>}</p>}
 <p><Link to={'/product/'+p.slug} onClick={close}>View full details</Link></p><button className="btn alt" onClick={()=>ref.current.close()}>Close</button></div></dialog>}
export function Search(){const go=useNavigate();const [q,setQ]=useState(''),[c,setC]=useState('all');return <form className="search" role="search" onSubmit={e=>{e.preventDefault();go('/shop/'+c+'?q='+encodeURIComponent(q))}}>
<select aria-label="Department" value={c} onChange={e=>setC(e.target.value)}>{Object.entries({all:'All',...cats}).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select><input type="search" aria-label="Search products" placeholder="Search Joshi Fashion" value={q} onChange={e=>setQ(e.target.value)}/><button>Search</button></form>}
export const Floating=()=><div className="float"><button onClick={()=>scrollTo({top:0,behavior:'smooth'})}>Top</button><a href="https://wa.me/919764002151" target="_blank" rel="noreferrer">WhatsApp</a></div>;
