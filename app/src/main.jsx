import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { configurations, linkedin, milestones, projects, skills } from './data.js'
import './styles.css'

function Nav() {
  return <><a className="skip" href="#main">Skip to content</a><nav className="nav" aria-label="Main navigation"><div className="wrap"><a className="brand" href="#top"><span className="logo">AM</span><span>Albert Manoj</span></a><div className="links"><a href="#work">Work</a><a href="#playground">Demo</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a className="navcta" href={linkedin}>LinkedIn</a></div></div></nav></>
}

function Hero() {
  return <><section className="hero" id="top"><div><p className="eyebrow">Frontend engineering · Bangalore, India</p><h1>Complex data.<br/><span>Clear interfaces.</span></h1><p>I'm Albert Manoj, a frontend-focused software engineer with 5+ years of experience building enterprise dashboards, configuration-driven applications and reusable UI components.</p><div className="actions"><a className="btn primary" href="#work">Explore my work</a><a className="btn" href={linkedin}>Connect on LinkedIn</a></div></div><div className="hero-visual"><div className="chrome"><b>AM / ENGINEERING</b><span>2021–2026</span></div><div className="visual-head"><h2>Engineering at the interface</h2><p>From structured data and services to intuitive, responsive experiences.</p></div><div className="metrics-mini"><div className="readout"><b>5+</b><small>Years of experience</small></div><div className="readout"><b>30%</b><small>Reduction in feature development time</small></div><div className="readout"><b>UI</b><small>Reusable components</small></div><div className="readout"><b>API</b><small>Full-stack integration</small></div></div><div className="flow" aria-label="Data to user interface flow"><span>Data</span><i/><span>API</span><i/><span>UI</span><i/><span>User</span></div><p className="caption">Angular · TypeScript · React · Node.js</p></div></section><div className="impact" aria-label="Selected reported engineering results"><article><strong>70%+</strong><p>Less campaign form-development effort with a JSON-driven Angular interface.</p></article><article><strong>50%+</strong><p>Fewer operational and validation bugs in the network monitoring project.</p></article><article><strong>90%+</strong><p>Lower processing overhead for an optimized PrimeNG table hover calculation.</p></article></div></>
}

function ProjectCard({ project, expanded, onToggle }) {
  return <article className="project" id={'project-' + project.id}><div className="project-graphic"><img src={project.graphic} alt={project.alt} /></div><div className="project-content"><span className="meta">{project.date}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div><button type="button" className="detail-button" aria-expanded={expanded} aria-controls={'detail-' + project.id} onClick={onToggle}>{expanded ? 'Hide case details' : 'Explore case details'} <span aria-hidden="true">{expanded ? '−' : '+'}</span></button>{expanded && <div className="case-detail" id={'detail-' + project.id}><p>{project.detail}</p><h4>Outcome</h4><ul>{project.impact.map(item => <li key={item}>{item}</li>)}</ul>{project.id === 'network' && <a className="textlink" href="#playground">Try the illustrative form demo →</a>}</div>}</div></article>
}

function Projects({ filter, setFilter, expanded, toggleProject }) {
  const options = ['All', 'Angular', 'React', 'Node.js']
  const shown = projects.filter(project => filter === 'All' || project.filters.includes(filter))
  return <section id="work"><div className="section-head"><div><p className="eyebrow">Selected work</p><h2>What I’ve built</h2></div><p>Highlights from client projects delivered at Anblicks, spanning enterprise applications, operational data and modernization.</p></div>
    <div className="filter-bar"><div role="group" aria-label="Filter projects by technology" className="filter-options">{options.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><span role="status" className="result-count">{shown.length} of {projects.length} projects</span></div>
    <div className="projects">{shown.map(project => <ProjectCard key={project.id} project={project} expanded={expanded.includes(project.id)} onToggle={() => toggleProject(project.id)} />)}</div><p className="caption">Project graphics are conceptual illustrations, not customer screenshots or production data.</p>
  </section>
}

function FormPlayground() {
  const [mode, setMode] = useState('inspection')
  const [values, setValues] = useState({})
  const [touched, setTouched] = useState(false)
  const [checked, setChecked] = useState(false)
  const fields = configurations[mode]
  function switchMode(next) { setMode(next); setValues({}); setTouched(false); setChecked(false) }
  function error(field) {
    const value = values[field.key] ?? ''
    if (!value.trim()) return 'Required field'
    if (field.type === 'number' && (!Number.isFinite(Number(value)) || Number(value) < field.min || Number(value) > field.max)) return 'Enter a number between 0 and 100'
    return ''
  }
  const valid = fields.every(f => !error(f))
  const payload = Object.fromEntries(fields.map(f => [f.key, (f.type === 'number' && values[f.key] !== undefined && values[f.key] !== '') ? Number(values[f.key]) : (values[f.key] ?? '')]))
  return <section className="feature" id="playground" aria-labelledby="demo-title"><div><p className="eyebrow">Engineering concept</p><h2 id="demo-title">Change the configuration.<br/>Change the UI.</h2><p>One approach used in my network monitoring work was to derive interfaces from structured configuration rather than hard-code every variation. Try both modes, enter values and validate the resulting payload. This is an illustrative React implementation, not original client code.</p><p className="demo-tip">No data is sent or stored. Everything happens locally in the browser.</p></div>
    <div className="demo"><div className="demo-top"><strong>Form playground</strong><span className="demo-label">Live React demo</span></div><div className="demo-inner"><form onSubmit={e => {e.preventDefault();setTouched(true);setChecked(true)}} noValidate><div className="tabs" role="group" aria-label="Form configuration">{['inspection','monitor'].map(item => <button type="button" key={item} aria-pressed={mode === item} onClick={() => switchMode(item)}>{item[0].toUpperCase()+item.slice(1)}</button>)}</div><div className="form-fields">{fields.map(field => <div key={field.key}><label htmlFor={'demo-' + field.key}>{field.label}</label><input id={'demo-' + field.key} type={field.type} min={field.min} max={field.max} required={field.required} aria-invalid={touched && !!error(field)} aria-describedby={touched && error(field) ? 'error-'+field.key : undefined} placeholder={field.placeholder} value={values[field.key] ?? ''} onChange={e => {setValues(prev => ({...prev,[field.key]: e.target.value}));setChecked(false)}}/>{touched && error(field) && <span id={'error-'+field.key} className="field-error">{error(field)}</span>}</div>)}</div><div className="demo-actions"><button type="submit" className="validate">Validate</button><button type="button" onClick={() => {setValues({});setTouched(false);setChecked(false)}}>Reset</button></div></form><div><p className="preview-label">Live JSON payload</p><pre className="schema" aria-live="polite">{JSON.stringify({ configuration: mode, fields: payload }, null, 2)}</pre></div></div><div role="status" className={'demo-foot ' + (checked ? (valid ? 'valid' : 'invalid') : '')}>{checked ? (valid ? '✓ Validation passed. Payload is ready.' : 'Please correct the highlighted fields.') : 'Choose a mode and change the inputs to update the payload.'}</div></div>
  </section>
}

function Experience({ onProject }) {
  const [open, setOpen] = useState(null)
  return <section id="experience" className="timeline"><div className="timeline-grid"><div><p className="eyebrow">Experience</p><h2>Anblicks<br/>2021–2026</h2><p>Engineer II – App Engineering &amp; AI. Five-plus years of project delivery, from responsive frontend development to complex enterprise interfaces.</p><p className="award"><strong>Star Performer Award</strong><br/>September 2024 · Anblicks</p></div><div className="milestones">{milestones.map((milestone,index) => <article key={milestone.title} className="milestone"><time>{milestone.date}</time><h3><button type="button" className="timeline-button" aria-expanded={open === index} aria-controls={'milestone-' + index} onClick={() => setOpen(open === index ? null : index)}>{milestone.title}<span aria-hidden="true">{open === index ? '−' : '+'}</span></button></h3><p>{milestone.description}</p>{open === index && <div className="timeline-detail" id={'milestone-' + index}>{milestone.project ? <><p>{projects.find(p => p.id === milestone.project).detail}</p><button className="textlink jump-link" onClick={() => onProject(milestone.project)}>Explore the related project →</button></> : <p>Early work included React-based dashboards and Drupal HTML/CSS improvements.</p>}</div>}</article>)}</div></div></section>
}

function Skills() {
  const [search,setSearch] = useState('')
  const term = search.trim().toLowerCase()
  const matching = skills.map(group => ({...group,items:group.items.filter(item => item.toLowerCase().includes(term))}))
  const count = matching.reduce((total,group) => total + group.items.length,0)
  return <section id="skills" className="skill-section"><div className="section-head"><div><p className="eyebrow">Technical toolkit</p><h2>Skills &amp; foundations</h2></div><p>Computer Engineering, B.E. (Mumbai University, 2019) · Diploma (Government Polytechnic, Ratnagiri, 2016).</p></div><div className="skill-search"><label htmlFor="skill-search">Search skills</label><div className="search-row"><input id="skill-search" type="search" placeholder="e.g. Angular, SQL, React" value={search} onChange={e => setSearch(e.target.value)}/>{search && <button className="filter-clear" onClick={() => setSearch('')}>Clear</button>}</div><span className="result-count" role="status">{count} {count === 1 ? 'match' : 'matches'}</span></div><div className="skill-groups">{matching.filter(group=>group.items.length).map(group=><article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tags">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>{count===0 && <p className="empty-state">No skills match that search. Try a different term.</p>}</section>
}

function App(){
  const [filter,setFilter]=useState('All')
  const [expanded,setExpanded]=useState([])
  function toggleProject(id){setExpanded(old=>old.includes(id)?old.filter(item=>item!==id):[...old,id])}
  function openProject(id) {setFilter('All'); setExpanded(old=>old.includes(id)?old:[...old,id]); requestAnimationFrame(()=>document.getElementById('project-'+id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
  return <><Nav/><main id="main" className="wrap"><Hero/><Projects filter={filter} setFilter={setFilter} expanded={expanded} toggleProject={toggleProject}/><FormPlayground/><Experience onProject={openProject}/><Skills/></main><footer className="footer"><div className="wrap"><div><h2>Albert Manoj</h2><p>Frontend software engineer · Bangalore, India</p></div><a className="btn primary" href={linkedin}>Connect on LinkedIn</a></div></footer></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
