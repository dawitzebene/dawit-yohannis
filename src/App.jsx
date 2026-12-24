import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUp, Award, BriefcaseBusiness, CheckCircle2, Download, GraduationCap, Globe2, Mail, MapPin, Menu, Network, Sun, Wrench, X, Zap } from 'lucide-react'
import { projects } from './data/projects'
import { expertise } from './data/skills'
import visionaryPortrait from './image/Electrical Engineering Visionary.png'
import solarWorkspace from './image/Solar Energy Engineering Workspace.png'
import solarProjectImage from './image/project/Solar Energy System Design Workspace.png'
import circuitProjectImage from './image/project/Electrical Circuit Design Lab.png'
import installationProjectImage from './image/project/Electrical Installation_ Safe, Reliable, Efficient.png'
import powerSystemsProjectImage from './image/project/photo_2026-12-24_11-07-29.jpg'

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Expertise', 'expertise'], ['Experience', 'experience'],
  ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact'],
]

const projectImages = {
  'solar-energy-system-design': { src: solarProjectImage, alt: 'Solar energy system design workspace' },
  'electrical-circuit-design': { src: circuitProjectImage, alt: 'Electrical circuit design laboratory' },
  'electrical-installation': { src: installationProjectImage, alt: 'Professional electrical installation and safety equipment' },
  'power-systems-project': { src: powerSystemsProjectImage, alt: 'Power systems transmission and generation project' },
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Go to home">
          <span className="brand-mark">DE</span><span className="brand-name">Engineering Portfolio</span>
        </a>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="button button-small nav-cv" href="#contact"><Download size={16} /> Download CV</a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, copy }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="technical-grid" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="hero-kicker"><span />Electrical Engineering <b>|</b> Power Systems <b>|</b> Solar Energy</div>
          <h1>Engineering smarter power solutions for a <em>sustainable future.</em></h1>
          <p>Third-year Electrical Engineering student and remote engineering professional, focused on power systems, solar energy, and practical electrical solutions that deliver lasting value.</p>
          <div className="hero-actions">
            <a className="button" href="#projects">Explore My Work <ArrowRight size={18} /></a>
            <a className="button button-outline" href="#contact"><Download size={18} /> Download CV</a>
          </div>
          <div className="social-row" aria-label="Social links">
            <a href="#" aria-label="LinkedIn"><Globe2 size={18} /></a><a href="#" aria-label="GitHub"><Globe2 size={18} /></a><a href="mailto:dawitzebene883@gmail.com" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <div className="portrait-placeholder"><img src={visionaryPortrait} alt="Electrical engineering professional portrait" /></div>
            <div className="portrait-corner top" /><div className="portrait-corner bottom" />
          </div>
          <div className="floating-note"><Sun size={20} /><div><strong>Renewable Energy</strong><span>Solar system design</span></div></div>
          <div className="system-badge"><Network size={19} /><span>POWER<br /><b>SYSTEMS</b></span></div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return <section className="section" id="about"><div className="container about-grid"><div className="about-photo reveal"><div className="photo-placeholder"><img src={solarWorkspace} alt="Electrical engineering professional working with solar energy systems" /></div><div className="experience-chip"><strong>03</strong><span>Years of academic<br />engineering journey</span></div></div><div className="about-copy reveal"><SectionHeading eyebrow="About Me" title="Applying engineering principles to real-world challenges." /><p>I am an Electrical Engineering professional in training with a focused interest in power systems and solar energy. My academic work at Jimma University is complemented by practical remote engineering exposure with a New Zealand-based company.</p><p>I approach every project with a strong foundation in analysis, safety, and clear technical communication—bringing curiosity, responsibility, and a continuous-learning mindset to international collaboration.</p><div className="about-facts"><div><span>Location</span><strong>Ethiopia · Remote</strong></div><div><span>Focus</span><strong>Power & Renewables</strong></div></div></div></div></section>
}

function Expertise() {
  const icons = { zap: Zap, sun: Sun, circuit: Network, wrench: Wrench }
  return <section className="section muted" id="expertise"><div className="container"><SectionHeading eyebrow="Technical Expertise" title="Engineering capability with a practical perspective." copy="Core disciplines developed through academic learning and hands-on project work." /><div className="expertise-grid">{expertise.map((item, i) => { const Icon = icons[item.icon]; return <article className="expertise-card reveal" key={item.title}><div className="expertise-icon"><Icon size={25} /></div><span className="card-index">0{i + 1}</span><h3>{item.title}</h3><p>{item.description}</p><ul>{item.skills.map(skill => <li key={skill}><CheckCircle2 size={14} />{skill}</li>)}</ul><div className="tools"><span>Tools</span><p>Software or tools to be listed</p></div></article> })}</div></div></section>
}

function Experience() {
  return <section className="section" id="experience"><div className="container"><SectionHeading eyebrow="Professional Experience" title="International engineering work, delivered remotely." /><article className="experience-card reveal"><div className="timeline-marker"><BriefcaseBusiness size={20} /></div><div className="experience-main"><div className="experience-head"><div><span className="role-label">Position / Role</span><h3>Solar Energy Engineering Associate</h3><p>Company Name · Employment Type</p></div><div className="remote-tag">Remote · New Zealand</div></div><div className="experience-meta"><span><strong>Duration</strong>Start date — Present</span><span><strong>Work area</strong>Solar energy design</span></div><div className="responsibility-grid"><div><h4>Responsibilities</h4><ul><li>Support solar energy design and engineering activities.</li><li>Prepare technical inputs and documentation.</li><li>Collaborate remotely with an international team.</li></ul></div><div><h4>Scope & Contributions</h4><ul><li>Projects handled — editable placeholder.</li><li>Key contribution — editable placeholder.</li><li>Professional achievement — to be verified.</li></ul></div></div></div></article></div></section>
}

function Projects() {
  return <section className="section muted" id="projects"><div className="container"><SectionHeading eyebrow="Featured Projects" title="Selected engineering work." copy="A curated selection of academic and professional project themes. Add verified project details and imagery when available." /><div className="projects-grid">{projects.map((project) => {
    const image = projectImages[project.id]
    return <article className="project-card reveal" key={project.id}><Link className="project-image" to={`/projects/${project.id}`} aria-label={`View ${project.title}`}>
      {image
        ? <img className="project-photo" src={image.src} alt={image.alt} />
        : <div className={`engineering-drawing drawing-${project.accent}`}><span>{project.accent}</span><div className="drawing-line" /><div className="drawing-node n1" /><div className="drawing-node n2" /><div className="drawing-node n3" /></div>}
    </Link><div className="project-content"><span>{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tools.map(tool => <small key={tool}>{tool}</small>)}</div><Link className="project-link" to={`/projects/${project.id}`}>View Project Details <ArrowRight size={16} /></Link></div></article>
  })}</div></div></section>
}

function Education() {
  return <section className="section" id="education"><div className="container education-grid"><div><SectionHeading eyebrow="Education" title="Building a strong technical foundation." /><article className="education-card reveal"><div className="education-icon"><GraduationCap size={28} /></div><div><span>Academic Institution</span><h3>Jimma University</h3><p>Bachelor of Science · Electrical Engineering</p><div className="education-status"><b>Third Year</b><span>Academic period — to be added</span></div></div></article></div><div className="education-details reveal"><h3>Academic Focus</h3><div className="detail-block"><span>Relevant Coursework</span><p>Power systems and electrical engineering coursework to be listed.</p></div><div className="detail-block"><span>Academic Achievements</span><p>Verified academic achievements — editable placeholder.</p></div><div className="detail-block"><span>Research Interests</span><p>Power systems, renewable energy, and practical electrical system design.</p></div></div></div></section>
}

function Certifications() {
  return <section className="section cert-section"><div className="container"><SectionHeading eyebrow="Certifications & Achievements" title="Professional development, recognition, and growth." /><div className="cert-grid">{['Professional Certification', 'Technical Training', 'Award / Achievement'].map((title, i) => <article className="cert-card reveal" key={title}><Award size={24} /><div><span>Credential 0{i + 1}</span><h3>{title}</h3><p>Institution · Date<br />Placeholder — add verified details</p></div></article>)}</div></div></section>
}

function ProfileValues() {
  const values = [['01', 'Engineering problem-solving', 'Structured thinking, clear analysis, and practical decision-making.'], ['02', 'Renewable energy development', 'Supporting the responsible growth of sustainable energy systems.'], ['03', 'Technical innovation', 'Applying engineering knowledge to improve practical solutions.'], ['04', 'International collaboration', 'Communicating clearly across cultures and distributed teams.']]
  return <section className="values-section"><div className="container"><div className="values-heading"><SectionHeading eyebrow="Professional Profile" title="Principles that guide my work." /></div><div className="values-grid">{values.map(([n, t, d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
}

function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setStatus({ type: 'error', message: 'Please complete all required fields correctly.' })
      return
    }

    if (isSubmitting) return

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
    console.log("Submit function started");
    console.log("Formspree endpoint:", endpoint);
    if (!endpoint) {
      setStatus({ type: 'error', message: 'Sorry, your message could not be sent. Please try again.' })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: 'loading', message: 'Sending your message…' })

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) throw new Error('Formspree submission failed')

      form.reset()
      setStatus({
        type: 'success',
        message: "Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.",
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Sorry, your message could not be sent. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return <section className="section contact-section" id="contact">
    <div className="container contact-grid">
      <div className="contact-copy reveal">
        <SectionHeading eyebrow="Contact" title="Let’s discuss engineering possibilities." />
        <p>Open to professional conversations, technical collaboration, and opportunities in power systems and renewable energy.</p>
        <div className="contact-list">
          <a href="mailto:dawitzebene883@gmail.com"><Mail size={18} /><div><span>Email</span><strong>dawitzebene883@gmail.com</strong></div></a>
          <a href="#"><Globe2 size={18} /><div><span>LinkedIn</span><strong>LinkedIn profile</strong></div></a>
          <div><MapPin size={18} /><div><span>Location</span><strong>Ethiopia · Open to remote work</strong></div></div>
        </div>
      </div>

      <form className="contact-form reveal" onSubmit={submit}>
        <div className="form-row">
          <label>Full Name
            <input name="name" type="text" required minLength="2" autoComplete="name" placeholder="Your full name" />
          </label>
          <label>Email Address
            <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </label>
        </div>
        <label>Subject
          <input name="subject" type="text" required minLength="3" placeholder="What would you like to discuss?" />
        </label>
        <label>Message
          <textarea name="message" required minLength="10" rows="5" placeholder="Write your message" />
        </label>
        <input name="_gotcha" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" className="honeypot" />
        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Message'} <ArrowRight size={18} />
        </button>
        {status.message && <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>}
      </form>
    </div>
  </section>
}

function Footer() { return <footer><div className="container footer-grid"><div><a className="footer-brand" href="#home"><span className="brand-mark">DE</span><strong>Electrical Engineering Portfolio</strong></a><p>Engineering smarter power solutions for a sustainable future.</p></div><div><span>Navigation</span>{navItems.slice(0, 5).map(([l, i]) => <a key={i} href={`#${i}`}>{l}</a>)}</div><div><span>Connect</span><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="mailto:dawitzebene883@gmail.com">Email</a></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} Personal Portfolio. All rights reserved.</p><a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a></div></footer> }

function Home() { useEffect(() => { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible') }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); return () => observer.disconnect() }, []); return <><Navbar /><main><Hero /><About /><Expertise /><Experience /><Projects /><Education /><Certifications /><ProfileValues /><Contact /></main><Footer /></> }

function ProjectDetails() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id) || projects[0]
  const image = projectImages[project.id]
  return <><Navbar /><main className="project-detail"><div className="container"><Link className="back-link" to="/#projects"><ArrowLeft size={17} /> Back to projects</Link><div className="detail-hero"><div><span>{project.category}</span><h1>{project.title}</h1><p>{project.description}</p></div>{image ? <img className="detail-photo" src={image.src} alt={image.alt} /> : <div className={`detail-visual drawing-${project.accent}`}><span>{project.accent}</span></div>}</div><div className="detail-grid"><article><h2>Project Overview</h2><p>Add the verified project overview, intended application, and scope here.</p></article><article><h2>Problem Statement</h2><p>Describe the engineering challenge this project addresses.</p></article><article><h2>Engineering Approach</h2><p>Explain the technical methodology, design decisions, and engineering considerations.</p></article><article><h2>Design Process</h2><p>Document diagrams, calculations, review stages, and iterations.</p></article><article><h2>Results</h2><p>Present measurable and verified outcomes only.</p></article><aside><h3>Tools Used</h3>{project.tools.map(tool => <span key={tool}>{tool}</span>)}</aside></div></div></main><Footer /></>
}

export default function App() { return <BrowserRouter><Routes><Route path="/" element={<Home />} /><Route path="/projects/:id" element={<ProjectDetails />} /></Routes></BrowserRouter> }
