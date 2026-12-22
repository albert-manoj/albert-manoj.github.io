import { linkedin } from './data.js'

export function Nav() {
  return <><a className="skip" href="#main">Skip to content</a><nav className="nav" aria-label="Main navigation"><div className="wrap"><a className="brand" href="#top"><span className="logo">AM</span><span>Albert Manoj</span></a><div className="links"><a href="#work">Work</a><a href="#playground">Demo</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a className="navcta" href={linkedin}>LinkedIn</a></div></div></nav></>
}

export function Hero() {
  return <><section className="hero" id="top"><div><p className="eyebrow">Frontend engineering · Bangalore, India</p><h1>Complex data.<br/><span>Clear interfaces.</span></h1><p>I'm Albert Manoj, a frontend-focused software engineer with 5+ years of experience building enterprise dashboards, configuration-driven applications and reusable UI components.</p><div className="actions"><a className="btn primary" href="#work">Explore my work</a><a className="btn" href={linkedin}>Connect on LinkedIn</a></div></div><div className="hero-visual"><div className="chrome"><b>AM / ENGINEERING</b><span>2021–2026</span></div><div className="visual-head"><h2>Engineering at the interface</h2><p>From structured data and services to intuitive, responsive experiences.</p></div><div className="metrics-mini"><div className="readout"><b>5+</b><small>Years of experience</small></div><div className="readout"><b>30%</b><small>Reduction in feature development time</small></div><div className="readout"><b>UI</b><small>Reusable components</small></div><div className="readout"><b>API</b><small>Full-stack integration</small></div></div><div className="flow" aria-label="Data to user interface flow"><span>Data</span><i/><span>API</span><i/><span>UI</span><i/><span>User</span></div><p className="caption">Angular · TypeScript · React · Node.js</p></div></section><div className="impact" aria-label="Selected reported engineering results"><article><strong>70%+</strong><p>Less campaign form-development effort with a JSON-driven Angular interface.</p></article><article><strong>50%+</strong><p>Fewer operational and validation bugs in the network monitoring project.</p></article><article><strong>90%+</strong><p>Lower processing overhead for an optimized PrimeNG table hover calculation.</p></article></div></>
}


export function Footer() {
  return <footer className="footer"><div className="wrap"><div><h2>Albert Manoj</h2><p>Frontend software engineer · Bangalore, India</p></div><a className="btn primary" href={linkedin}>Connect on LinkedIn</a></div></footer>
}
