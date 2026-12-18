import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
export default function ProjectCard({ project, index = 0 }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: index * .08 }} whileHover={{ y: -7 }}>
    <div className="project-image"><img src={project.image} alt={`${project.title} project preview`} loading="lazy"/><span className="image-tag">{project.category}</span></div>
    <div className="project-body"><div className="project-title-row"><h3>{project.title}</h3><ArrowUpRight size={19}/></div><p>{project.description}</p><div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="project-actions"><a className="btn btn-muted" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code</a>{project.demo ? <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live demo</a> : <span className="btn btn-disabled" title="Add your deployed website URL in src/data/portfolio.js"><ExternalLink size={16}/> Demo soon</span>}</div></div>
  </motion.article>
}
