import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BusFront, Menu, X, Phone, Instagram, ArrowUpRight } from 'lucide-react';

const PHONE = '9941630360';
const WA = `https://wa.me/91${PHONE}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);
  const nav = [['Home', '/'], ['Our Buses', '/fleet'], ['About Us', '/about'], ['Contact', '/contact']];
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Group travel made comfortable.</span><div className="topbar-right"><a href={`tel:${PHONE}`}><Phone size={13}/> +91 {PHONE}</a><a href="https://www.instagram.com/sri_aadinath_travels/" target="_blank" rel="noreferrer"><Instagram size={13}/> Instagram</a></div></div></div>
    <header className="site-header"><div className="container header-inner">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><BusFront size={25}/></span><span className="brand-text"><strong>SRI ADHINATH</strong><small>TRAVELS</small></span></Link>
      <nav className={open ? 'main-nav open' : 'main-nav'}>{nav.map(([label, path]) => <NavLink key={path} to={path} onClick={close} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}<Link className="mobile-book" to="/book" onClick={close}>Request a Quote <ArrowUpRight size={16}/></Link></nav>
      <div className="header-actions"><a className="header-phone" href={`tel:${PHONE}`}><Phone size={16}/><span><small>Call for booking</small><b>+91 {PHONE}</b></span></a><Link className="btn btn-primary header-cta" to="/book">Book a Bus <ArrowUpRight size={16}/></Link></div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    </div></header>
    {location.pathname !== '/admin' && <a className="floating-wa" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp Sri Adhinath Travels"><span>Chat with us</span><Phone size={19}/></a>}
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div className="footer-brand"><Link to="/" className="brand brand-light"><span className="brand-mark"><BusFront size={25}/></span><span className="brand-text"><strong>SRI ADHINATH</strong><small>TRAVELS</small></span></Link><p>Comfortable group travel starts with a simple conversation. Tell us where you are going and we will help plan the journey.</p><a href="https://www.instagram.com/sri_aadinath_travels/" target="_blank" rel="noreferrer" className="social-link"><Instagram size={17}/> Follow on Instagram</a></div>
    <div><h4>Explore</h4><Link to="/fleet">Our buses</Link><Link to="/book">Request a quote</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
    <div><h4>Contact</h4><a href="tel:9941630360">+91 99416 30360</a><a href="https://wa.me/919941630360" target="_blank" rel="noreferrer">WhatsApp booking</a><a href="https://www.instagram.com/sri_aadinath_travels/" target="_blank" rel="noreferrer">Instagram profile</a></div>
    <div className="footer-cta"><span className="eyebrow eyebrow-light">PLANNING A GROUP TRIP?</span><h3>Let's get you there.</h3><Link className="btn btn-orange" to="/book">Request a Quote <ArrowUpRight size={16}/></Link></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Sri Adhinath Travels. All rights reserved.</span><span>Bookings are confirmed only after the team confirms availability and pricing.</span></div></footer>;
}

export { PHONE, WA };
