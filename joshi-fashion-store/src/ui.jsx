import {createContext,useContext,useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {QuickView} from './extras';
import {motion} from 'framer-motion';
const Ctx=createContext();export const useStore=()=>useContext(Ctx);
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
export function Store({children}){
 const [cart,setCart]=useState(()=>load('cart')),[wish,setWish]=useState(()=>load('wish'));
 useEffect(()=>{localStorage.setItem('cart',JSON.stringify(cart));localStorage.setItem('wish',JSON.stringify(wish))},[cart,wish]);
 const setQty=(s,q)=>setCart(c=>{const n={...c,[s]:q};if(q<1)delete n[s];return n});
 const toggle=s=>setWish(w=>({...w,[s]:!w[s]}));
 return <Ctx.Provider value={{cart,wish,setQty,toggle}}>{children}</Ctx.Provider>}
export const rs=n=>'₹'+n.toLocaleString('en-IN');
export const Price=({p})=><p className="price">{p.from&&'From '}{rs(p.price)} {p.mrp&&<s>{rs(p.mrp)}</s>}</p>;
export function tilt(e){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg)`}
export const flat=e=>e.currentTarget.style.transform='';
function Add({p}){const {cart,setQty}=useStore();return p.from?<Link className="btn add" to={'/product/'+p.slug}>View options</Link>:<button className="btn add" onClick={()=>setQty(p.slug,(cart[p.slug]||0)+1)}>{cart[p.slug]?`In cart: ${cart[p.slug]}. Add more`:'Add to cart'}</button>}
export function Grid({list}){const [q,setQ]=useState(null);return <><div className="grid">{list.map((p,i)=><motion.article key={p.slug} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%4)*.08}}>
 <Link to={'/product/'+p.slug} className="pic" onPointerMove={tilt} onPointerLeave={flat}><img src={p.images[0]} alt={p.name} loading="lazy"/>{p.images[1]&&<img className="alt-img" src={p.images[1]} alt="" loading="lazy"/>}{p.mrp&&<b>-{Math.round((1-p.price/p.mrp)*100)}%</b>}</Link><button className="quick" onClick={()=>setQ(p)}>Quick view</button>
 <h3>{p.name}</h3><Price p={p}/><Add p={p}/></motion.article>)}</div>{q&&<QuickView p={q} close={()=>setQ(null)}/>}</>}
