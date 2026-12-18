import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../features/theme/themeSlice'
const links = [{ to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/skills', label: 'Skills' }, { to: '/projects', label: 'Projects' }, { to: '/contact', label: 'Contact' }]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const dispatch = useDispatch()
  const mode = useSelector(state => state.theme.mode)
  return <header className="nav-wrap"><nav className="navbar" aria-label="Main navigation">
    <Link to="/" className="brand" onClick={() => setOpen(false)}>Bishesh<span> Shahi</span></Link>
    <div className="desktop-links">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{link.label}</NavLink>)}</div>
    <div className="nav-actions"><button className="theme-btn" onClick={() => dispatch(toggleTheme())} aria-label="Toggle color theme">{mode === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button><a className="hire-btn" href="mailto:bisheshshahi2001@gmail.com?subject=Internship%20opportunity">Hire me <ArrowUpRight size={16}/></a><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button></div>
  </nav>{open && <div className="mobile-links">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>{link.label}</NavLink>)}<a href="mailto:bisheshshahi2001@gmail.com">Hire me ↗</a></div>}</header>
}
