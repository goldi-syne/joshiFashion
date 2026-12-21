import {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,NavLink,Link,useLocation} from 'react-router-dom';
import {motion,MotionConfig} from 'framer-motion';
import {Store,useStore} from './ui';
import {Search,Floating} from './extras';
import Home from './home';
import {Info,Account,Sale} from './more';
import {Shop,Product,Cart,Wishlist} from './pages';
import {cats} from './data';
import './styles.css';
function App(){const {pathname,search}=useLocation();const {cart}=useStore();const [open,setOpen]=useState(false);useEffect(()=>{setOpen(false);scrollTo(0,0)},[pathname]);const n=Object.values(cart).reduce((a,b)=>a+b,0);
 return <><p className="announce">Free shipping on prepaid orders. ₹100 off your first order with WELCOME100.</p>
 <header><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button><Link to="/" className="logo">Joshi Fashion</Link><div className="tools"><NavLink to="/account">Account</NavLink><NavLink to="/account/orders">Orders</NavLink><NavLink to="/wishlist">Wishlist</NavLink><NavLink to="/cart">Cart ({n})</NavLink></div>
 <nav className={open?'open':''}>{Object.entries({new:'New arrival',women:'Women',kids:'Kids',beauty:'Beauty',jewellery:'Jewellery',accessories:'Other'}).map(([k,v])=><NavLink key={k} to={'/shop/'+k}>{v}</NavLink>)}<NavLink to="/sale">Sale</NavLink></nav><Search/></header>
 <motion.main key={pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><Routes><Route path="/" element={<Home/>}/><Route path="/shop/:cat" element={<Shop key={pathname+search}/>}/><Route path="/sale" element={<Sale/>}/><Route path="/info/:id" element={<Info/>}/><Route path="/account/:tab?" element={<Account/>}/><Route path="/product/:slug" element={<Product key={pathname}/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Cart checkout/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="*" element={<section><h1>Page not found</h1></section>}/></Routes></motion.main>
 <Floating/><footer><p className="logo">Joshi Fashion</p><p>Warehouse, shipping and returns: Kakdepark Tanaji Nagar, Chinchwad, Pune 411033<br/>support@joshifashion.com, +91 9764002151</p>
 {[['about','About us'],['contact','Contact'],['faq','FAQ'],['privacy','Privacy'],['terms','Terms'],['shipping','Shipping'],['returns','Returns']].map(([k,t])=><Link key={k} to={'/info/'+k}>{t}</Link>)}<p>Registered office: Plot No. 512 Santoshi Mata Colony, Near Shivaji Nagar, Karanja Lad, Dist. Washim 444105</p><p>{[['Instagram','https://www.instagram.com/official.joshi.fashion'],['Facebook','https://www.facebook.com/share/AWsgypwidWEQJ6HE/'],['YouTube','https://youtube.com/@joshifashion'],['X','https://x.com/JoshiFashionPUN'],['LinkedIn','https://www.linkedin.com/in/joshi-fashion-95621a358/'],['Amazon','https://www.amazon.in/storefront?me=A2NRASXLHSTO4I'],['Meesho','https://www.meesho.com/MSJOSHIFASHION'],['Sitemap','https://joshifashion.com/sitemap/']].map(([t,h])=><a key={t} href={h}>{t}</a>)}</p><p>Also available on Flipkart.</p></footer></>}
createRoot(document.getElementById('root')).render(<BrowserRouter><Store><MotionConfig reducedMotion="user"><App/></MotionConfig></Store></BrowserRouter>);
