import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { projects } from '../data/portfolio'
import { Github } from 'lucide-react'
export default function Projects() { return <main className="page-shell section-shell"><SectionHeading eyebrow="MY WORK" title="Projects I've" accent="worked on." description="I learn best by building. Here's a project that demonstrates my current full-stack learning journey."/><div className="project-grid projects-page-grid">{projects.map((project,i)=><ProjectCard key={project.title} project={project} index={i}/>)}</div><Reveal className="more-projects"><Github/><div><h3>More work is on GitHub</h3><p>I'm continuing to build and will add more projects as they're ready.</p></div><a className="btn btn-outline" href="https://github.com/bisheshshahi2001-png" target="_blank" rel="noreferrer">Explore GitHub ↗</a></Reveal></main> }
