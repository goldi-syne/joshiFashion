import {useState} from 'react';
import {Link,useParams,useSearchParams} from 'react-router-dom';
import {products,cats,site} from './data';
import {Grid,Price,useStore,rs} from './ui';
export function Shop(){const {cat}=useParams();const [sort,setSort]=useState(''),[params]=useSearchParams(),[q,setQ]=useState(params.get('q')||''),[sale,setSale]=useState(false),[max,setMax]=useState(1e9),[n,setN]=useState(8);
 const list=products.filter(p=>(cat==='all'||p.cat===cat||(cat==='accessories'&&['watches','bags','jewellery'].includes(p.cat)))&&p.name.toLowerCase().includes(q.toLowerCase())&&(!sale||p.mrp)&&p.price<=max);
 if(sort)list.sort((a,b)=>(a.price-b.price)*sort);
 return <section className="results"><aside><h3>Department</h3>{Object.entries({all:'All products',...cats}).map(([k,v])=><Link key={k} to={'/shop/'+k} aria-current={k===cat?'page':undefined}>{v}</Link>)}
<h3>Price</h3>{[[1e9,'Any price'],[500,'Up to ₹500'],[1500,'Up to ₹1,500'],[2500,'Up to ₹2,500']].map(([v,t])=><label key={v}><input type="radio" name="price" checked={max===v} onChange={()=>setMax(v)}/> {t}</label>)}
<h3>Offers</h3><label><input type="checkbox" onChange={e=>setSale(e.target.checked)}/> On sale</label></aside>
<div><div className="filters"><h1>{cats[cat]||'All products'}</h1><span>{list.length} results</span><input aria-label="Filter by name" placeholder="Filter by name" value={q} onChange={e=>setQ(e.target.value)}/>
<select aria-label="Sort" onChange={e=>setSort(+e.target.value||'')}><option value="">Featured</option><option value="1">Price: low to high</option><option value="-1">Price: high to low</option></select></div>
{list.length?<><Grid list={list.slice(0,n)}/>{list.length>n&&<p><button className="btn alt" onClick={()=>setN(n+8)}>Show more</button></p>}</>:<p>No products match. Clear a filter or search again.</p>}</div></section>}
export function Product(){const {slug}=useParams();const {cart,wish,setQty,toggle}=useStore();const [n,setN]=useState(1),[img,setImg]=useState(0);
 const p=products.find(x=>x.slug===slug);if(!p)return <section><h1>Product not found</h1><Link to="/shop/all">Browse all products</Link></section>;
 const add=()=>setQty(slug,(cart[slug]||0)+n);
 return <><section className="detail buy"><div><img src={p.images[img]||p.images[0]} alt={p.name}/>{p.images.map((s,i)=><button key={s} className="thumb" onClick={()=>setImg(i)}><img src={s} alt={'View '+(i+1)}/></button>)}</div>
 <div><h1>{p.name}</h1><Price p={p}/>
 <p>Check sizes, colours and full description on the <a href={`${site}/product/${slug}/`}>current product page</a>.</p>
 {!p.from&&<><label>Quantity <input type="number" min="1" value={n} onChange={e=>setN(Math.max(1,+e.target.value))}/></label>
 <p><button className="btn" onClick={add}>Add to cart</button> <Link className="btn alt" to="/checkout" onClick={add}>Buy now</Link></p>{cart[slug]&&<p role="status">{cart[slug]} in your cart. <Link to="/cart">View cart</Link></p>}</>}
 <button className="btn alt" onClick={()=>toggle(slug)}>{wish[slug]?'Remove from wishlist':'Save to wishlist'}</button></div></section>
 <section><h2>You may also like</h2><Grid list={products.filter(x=>x.cat===p.cat&&x!==p)}/></section></>}
export function Cart({checkout}){const {cart,setQty}=useStore();const items=products.filter(p=>cart[p.slug]);const total=items.reduce((s,p)=>s+p.price*cart[p.slug],0);
 return <section><h1>{checkout?'Checkout':'Your cart'}</h1>{!items.length?<p>Your cart is empty. <Link to="/shop/all">Continue shopping</Link></p>:<>
 {items.map(p=><div className="line" key={p.slug}><img src={p.images[0]} alt=""/><span>{p.name}<br/>{rs(p.price)}</span><input aria-label="Quantity" type="number" min="1" value={cart[p.slug]} onChange={e=>setQty(p.slug,Math.max(1,+e.target.value))}/><button onClick={()=>setQty(p.slug,0)}>Remove</button></div>)}
 <h2>Total {rs(total)}</h2>
 {checkout?<div className="form">{['Full name','Email','Phone','Address','City','PIN code'].map(f=><input key={f} placeholder={f} aria-label={f}/>)}<p>Online payment isn’t connected in this prototype, so no order can be placed here.</p><button className="btn" disabled>Place order</button></div>:<p><Link to="/shop/all">Continue shopping</Link> <Link className="btn" to="/checkout">Proceed to checkout</Link></p>}</>}</section>}
export function Wishlist(){const {wish}=useStore();const l=products.filter(p=>wish[p.slug]);return <section><h1>Wishlist</h1>{l.length?<Grid list={l}/>:<p>Nothing saved yet. <Link to="/shop/all">Find something you like</Link></p>}</section>}
