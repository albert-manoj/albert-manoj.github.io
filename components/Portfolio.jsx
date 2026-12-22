'use client'

import { useState } from 'react'
import { configurations, milestones, projects, skills } from './data.js'
import { validateField } from './validation.js'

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
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [checked, setChecked] = useState(false)
  const [preview, setPreview] = useState('payload')
  const fields = configurations[mode]
  const errors = Object.fromEntries(fields.map(field => [field.key, validateField(field, values[field.key])]))
  const valid = fields.every(field => !errors[field.key])
  const payload = Object.fromEntries(fields.map(field => {
    const value = values[field.key] ?? ''
    return [field.key, field.type === 'number' && value !== '' && Number.isFinite(Number(value)) ? Number(value) : value]
  }))
  function reset() { setValues({}); setTouched({}); setSubmitted(false); setChecked(false) }
  function switchMode(next) { setMode(next); reset() }
  const displayed = preview === 'payload'
    ? { configuration: mode, fields: payload }
    : { configuration: mode, fields: fields.map(({ key, type, rules }) => ({ key, type, rules })) }
  return (
    <section className="feature" id="playground" aria-labelledby="demo-title">
      <div>
        <p className="eyebrow">Engineering concept</p>
        <h2 id="demo-title">Change the configuration.<br/>Change the UI.</h2>
        <p>One approach used in my network monitoring work was to derive interfaces and validation rules from structured configuration instead of hard-coding every variation. Switch modes and try invalid inputs to see the same components enforce different rules. This is an illustrative React implementation, not original client code.</p>
        <p className="demo-tip">No data is sent or stored. Everything happens locally in the browser.</p>
      </div>
      <div className="demo">
        <div className="demo-top"><strong>Form playground</strong><span className="demo-label">Live React demo</span></div>
        <div className="demo-inner">
          <form onSubmit={e => { e.preventDefault(); setSubmitted(true); setChecked(true) }} noValidate>
            <div className="tabs" role="group" aria-label="Form configuration">
              {Object.keys(configurations).map(item => <button type="button" key={item} aria-pressed={mode === item} onClick={() => switchMode(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}
            </div>
            <div className="form-fields">
              {fields.map(field => {
                const showError = (submitted || touched[field.key]) && !!errors[field.key]
                const hintId = 'hint-' + field.key
                const errorId = 'error-' + field.key
                return (
                  <div key={field.key}>
                    <label htmlFor={'demo-' + field.key}>{field.label}</label>
                    <input
                      id={'demo-' + field.key}
                      type={field.type}
                      min={field.rules.min}
                      max={field.rules.max}
                      step={field.rules.integer ? 1 : undefined}
                      required={field.rules.required}
                      aria-invalid={showError}
                      aria-describedby={showError ? hintId + ' ' + errorId : hintId}
                      placeholder={field.placeholder}
                      value={values[field.key] ?? ''}
                      onBlur={() => setTouched(prev => ({ ...prev, [field.key]: true }))}
                      onChange={e => { setValues(prev => ({ ...prev, [field.key]: e.target.value })); setChecked(false) }}
                    />
                    <span id={hintId} className="field-hint">{field.hint}</span>
                    {showError && <span id={errorId} className="field-error">{errors[field.key]}</span>}
                  </div>
                )
              })}
            </div>
            <div className="demo-actions"><button type="submit" className="validate">Validate</button><button type="button" onClick={reset}>Reset</button></div>
          </form>
          <div>
            <div className="tabs preview-tabs" role="group" aria-label="JSON preview">
              <button type="button" aria-pressed={preview === 'payload'} onClick={() => setPreview('payload')}>Live payload</button>
              <button type="button" aria-pressed={preview === 'rules'} onClick={() => setPreview('rules')}>Validation rules</button>
            </div>
            <p className="preview-label">{preview === 'payload' ? 'Live JSON payload' : 'Validation rule configuration'}</p>
            <pre className="schema" aria-live="polite">{JSON.stringify(displayed, null, 2)}</pre>
          </div>
        </div>
        <div role="status" className={'demo-foot ' + (checked ? (valid ? 'valid' : 'invalid') : '')}>{checked ? (valid ? '✓ Validation passed. Payload is ready.' : 'Please correct the highlighted fields.') : 'Choose a mode and try the configured validation rules.'}</div>
      </div>
    </section>
  )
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

export default function Portfolio(){
  const [filter,setFilter]=useState('All')
  const [expanded,setExpanded]=useState([])
  function toggleProject(id){setExpanded(old=>old.includes(id)?old.filter(item=>item!==id):[...old,id])}
  function openProject(id) {setFilter('All'); setExpanded(old=>old.includes(id)?old:[...old,id]); requestAnimationFrame(()=>document.getElementById('project-'+id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
  return <><Projects filter={filter} setFilter={setFilter} expanded={expanded} toggleProject={toggleProject}/><FormPlayground/><Experience onProject={openProject}/><Skills/></>
}

