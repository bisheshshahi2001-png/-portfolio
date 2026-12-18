import { Github, Mail, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
export default function Footer() { return <footer className="footer"><span>© {new Date().getFullYear()} Bishesh Shahi</span><span>Built with React, Tailwind CSS & Framer Motion.</span><div><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a><a href="#top" aria-label="Back to top"><ArrowUpRight size={17}/></a></div></footer> }
