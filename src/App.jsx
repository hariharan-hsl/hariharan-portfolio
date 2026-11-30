import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import photo from './assets/profile.jpg'
import { L } from './logos'

/* ====== EDIT YOUR DATA HERE ====== */
const EMAIL = 'hariharanhsl366@gmail.com'
const WORDS = ['Full Stack Developer', 'MERN Stack Developer', 'React.js Developer', 'UI/UX Enthusiast']
const NAV = [['about', 'About'], ['skills', 'Skills'], ['work', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']]
const STATS = [['6', 'Internships'], ['5', 'Projects Built'], ['8.00', 'CGPA'], ['2026', 'B.Tech Graduate']]
const TECH_STACK = [
  { category: 'Frontend', name: 'HTML5', logo: 'HTML5' },
  { category: 'Frontend', name: 'CSS3', logo: 'CSS3' },
  { category: 'Frontend', name: 'Bootstrap', logo: 'Bootstrap' },
  { category: 'Frontend', name: 'Tailwind CSS', logo: 'Tailwind' },
  { category: 'Frontend', name: 'JavaScript ES6+', logo: 'JavaScript' },
  { category: 'Frontend', name: 'React.js', logo: 'React' },
  { category: 'Frontend', name: 'Responsive Design', mark: 'RWD' },
  { category: 'Frontend', name: 'UI/UX Design', mark: 'UI' },
  { category: 'Backend', name: 'Node.js', logo: 'Node.js' },
  { category: 'Backend', name: 'Express.js', logo: 'Express' },
  { category: 'Backend', name: 'Python', logo: 'Python' },
  { category: 'Backend', name: 'Java', logo: 'Java' },
  { category: 'Backend', name: 'RESTful APIs', mark: 'API' },
  { category: 'Backend', name: 'CRUD', mark: 'CRUD' },
  { category: 'Database', name: 'MongoDB', logo: 'MongoDB' },
  { category: 'Database', name: 'Mongoose', logo: 'Mongoose' },
  { category: 'Database', name: 'Oracle SQL', logo: 'Oracle SQL' },
  { category: 'Auth & Security', name: 'JWT Authentication', logo: 'JWT' },
  { category: 'Auth & Security', name: 'Role-Based Authorization', mark: 'RBAC' },
  { category: 'DevOps & Tools', name: 'Git', logo: 'Git' },
  { category: 'DevOps & Tools', name: 'GitHub', logo: 'GitHub' },
  { category: 'DevOps & Tools', name: 'Postman', logo: 'Postman' },
  { category: 'DevOps & Tools', name: 'VS Code', logo: 'VS Code' },
  { category: 'DevOps & Tools', name: 'Figma', logo: 'Figma' },
]
const TECH_CATEGORIES = ['All', ...new Set(TECH_STACK.map(({ category }) => category))]
const SOFT_SKILLS = ['Problem Solving', 'UI/UX Thinking', 'Adaptability', 'Team Collaboration', 'Continuous Learning']
const JOBS = [
  ['MERN Full Stack Development Intern', 'Relie-Tech · Pondicherry', 'Gaining practical knowledge in MongoDB, Express.js, Node.js and React.js for full-stack development.'],
  ['JavaScript Intern', 'BrightTech'],
  ['UI/UX Design Intern', 'Highkon Medias'],
  ['React.js Intern', 'NoviTech'],
  ['Python Intern', 'HTGE-Technology'],
  ['Frontend Development Intern', 'Valvanet-Technology'],
]
// live: paste your deployed project URL to activate the eye button
const PROJECTS = [
  { cls: 'p1', name: 'BlueShell', sub: 'E-Commerce Platform', live: '',
    pts: ['Product browsing, order management and inventory tracking', 'REST APIs with Node.js, Express.js and Mongoose', 'JWT authentication with role-based authorization', 'Stock validation and order status tracking'],
    tags: ['react', 'tailwind', 'node', 'mongodb', 'jwt'] },
  { cls: 'p2', name: 'FlixStream', sub: 'OTT Streaming Platform', live: '',
    pts: ['Responsive React interface for browsing content', 'Frontend connected to Node.js and Express.js REST APIs', 'Content data managed in MongoDB'],
    tags: ['mongodb', 'express', 'react', 'node'] },
  { cls: 'p3', name: 'Hospital Appointment Booking', sub: 'Frontend System', live: '',
    pts: ['Responsive booking interface', 'Form validation and user-friendly navigation', 'Interactive UI features for booking'],
    tags: ['html', 'css', 'javascript'] },
  { cls: 'p4', name: 'Stock Prediction', sub: 'Machine Learning Project', live: '',
    pts: ['Predicts stock price trends from historical market data', 'Data preprocessing, model training and evaluation in Python', 'Visualises actual vs predicted prices'],
    tags: ['python', 'machinelearning', 'datavisualization'] },
  { cls: 'p5', name: 'Brain Tumor Detection', sub: 'Deep Learning Project', live: '',
    pts: ['Classifies brain MRI images to detect tumors', 'Image preprocessing and CNN-based model training', 'Evaluates model accuracy on test images'],
    tags: ['python', 'deeplearning', 'cnn'] },
  { cls: 'p6', name: 'House Construction', sub: 'Construction Management Platform', live: '',
    pts: ['Browse house construction plans and project services', 'Manage construction projects, materials and customer requirements', 'Track project updates through a responsive React interface', 'REST APIs and project data managed with Node.js and MongoDB'],
    tags: ['react', 'tailwind', 'node', 'mongodb'] },
]
/* ================================= */

function useReveal() {
  const r = useRef()
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && r.current.classList.add('on'), { threshold: 0.12 })
    io.observe(r.current)
    return () => io.disconnect()
  }, [])
  return r
}

function useTyping(words) {
  const [t, setT] = useState('')
  useEffect(() => {
    let w = 0, c = 0, d = false, id
    const tick = () => {
      const s = words[w]
      c += d ? -1 : 1
      setT(s.slice(0, c))
      let to = d ? 40 : 90
      if (!d && c === s.length) { d = true; to = 1400 }
      else if (d && c === 0) { d = false; w = (w + 1) % words.length; to = 300 }
      id = setTimeout(tick, to)
    }
    tick()
    return () => clearTimeout(id)
  }, [])
  return t
}

function Section({ id, k, title, children }) {
  const r = useReveal()
  return (
    <section id={id} ref={r} className="rv">
      <p className="k">{k}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Tilt({ className = '', children }) {
  const move = (e) => {
    const el = e.currentTarget, b = el.getBoundingClientRect()
    const px = (e.clientX - b.left) / b.width - 0.5, py = (e.clientY - b.top) / b.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg) scale(1.03)`
  }
  return (
    <div className={'tilt ' + className} onMouseMove={move} onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>
      {children}
    </div>
  )
}

function Stars() {
  const ref = useRef()
  useEffect(() => {
    const cv = ref.current, x = cv.getContext('2d')
    let S = [], raf
    const resize = () => {
      cv.width = innerWidth; cv.height = innerHeight
      S = Array.from({ length: 130 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.5 + 0.3, v: Math.random() * 0.25 + 0.05, p: Math.random() * 6 }))
    }
    resize()
    addEventListener('resize', resize)
    const loop = () => {
      x.clearRect(0, 0, cv.width, cv.height)
      for (const s of S) {
        s.p += 0.03; s.y -= s.v
        if (s.y < 0) s.y = cv.height
        x.globalAlpha = 0.5 + 0.5 * Math.sin(s.p)
        x.fillStyle = '#fff'
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.3); x.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas id="stars" ref={ref} />
}

function Hero3D() {
  const ref = useRef()
  useEffect(() => {
    const cv = ref.current
    const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true })
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    cam.position.z = 6
    const g = new THREE.Group(); scene.add(g)
    const m1 = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 1), new THREE.MeshBasicMaterial({ color: 0x915eff, wireframe: true, transparent: true, opacity: 0.55 }))
    const m2 = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.02, 8, 100), new THREE.MeshBasicMaterial({ color: 0x7fd6ff })); m2.rotation.x = 1.2
    const m3 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.02, 8, 100), new THREE.MeshBasicMaterial({ color: 0xff7ad9 })); m3.rotation.y = 1.2
    g.add(m1, m2, m3)
    const size = () => {
      const p = cv.parentElement
      r.setSize(p.clientWidth, p.clientHeight, false)
      cam.aspect = p.clientWidth / p.clientHeight; cam.updateProjectionMatrix()
    }
    const mouse = (e) => { g.rotation.x = (e.clientY / innerHeight - 0.5) * 0.6; g.rotation.y = (e.clientX / innerWidth - 0.5) * 0.6 }
    size(); addEventListener('resize', size); addEventListener('mousemove', mouse)
    let raf
    const loop = () => {
      m1.rotation.y += 0.004; m1.rotation.x += 0.002; m2.rotation.z += 0.006; m3.rotation.z -= 0.005
      r.render(scene, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('mousemove', mouse); r.dispose() }
  }, [])
  return <canvas id="gl" ref={ref} />
}

const Eye = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" />
  </svg>
)

function Contact() {
  const [f, setF] = useState({ n: '', e: '', m: '' })
  const [notice, setNotice] = useState(null)
  const [isSending, setIsSending] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 3000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const submit = async (e) => {
    e.preventDefault()
    setIsSending(true)
    setNotice(null)
    try {
      const response = await fetch('https://formspree.io/f/xjywqgkp', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      })
      if (!response.ok) throw new Error('Form submission failed')
      setNotice({ type: 'success', message: 'Message sent successfully!' })
      setF({ n: '', e: '', m: '' })
    } catch {
      setNotice({ type: 'error', message: 'Could not send your message. Please try again.' })
    } finally {
      setIsSending(false)
    }
  }
  return (
    <>
      <div className="contact">
        <form onSubmit={submit}>
          <label>Your Name<input name="name" required value={f.n} onChange={set('n')} placeholder="What’s your name?" /></label>
          <label>Your Email<input name="email" type="email" required value={f.e} onChange={set('e')} placeholder="What’s your email?" /></label>
          <label>Your Message<textarea name="message" rows="5" required value={f.m} onChange={set('m')} placeholder="What would you like to say?" /></label>
          <button className="btn" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send'}</button>
        </form>
        <div className="info tilt">
          <h3>Let’s talk</h3>
          <a href="tel:+919360242015">📞 +91 9360242015</a>
          <a href={'mailto:' + EMAIL}>✉️ {EMAIL}</a>
          <a href="https://linkedin.com/in/hariharan2619" target="_blank" rel="noopener noreferrer">🔗 linkedin.com/in/hariharan2619</a>
          <a href="https://github.com/sjjjal" target="_blank" rel="noopener noreferrer">💻 github.com/sjjjal</a>
        </div>
      </div>
      <div className={'toast' + (notice ? ' show' : '') + (notice && notice.type === 'error' ? ' error' : '')} role="status" aria-live="polite">
        <span>{notice && notice.type === 'error' ? '!' : '✓'}</span>{notice ? notice.message : ''}
      </div>
    </>
  )
}

export default function App() {
  const typed = useTyping(WORDS)
  const [activeTechCategory, setActiveTechCategory] = useState('All')
  const [showAllSkills, setShowAllSkills] = useState(false)
  const visibleTech = activeTechCategory === 'All'
    ? TECH_STACK
    : TECH_STACK.filter(({ category }) => category === activeTechCategory)
  const displayedTech = activeTechCategory === 'All' && !showAllSkills
    ? visibleTech.slice(0, 8)
    : visibleTech
  return (
    <>
      <Stars />
      <nav>
        <b>Hari<span>haran</span></b>
        <ul>{NAV.map(([id, label]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul>
      </nav>
      <main>
        <section className="hero">
          <div className="bar"><i /><u /></div>
          <div>
            <h1>Hi, I’m <span>Hariharan</span></h1>
            <p className="sub"><span className="cur">{typed}</span></p>
            <p className="about" style={{ fontSize: 15 }}>I build scalable, responsive web apps with the MERN stack: clean APIs, secure authentication and dynamic UIs.</p>
            <div className="btns"><a className="btn" href={`${import.meta.env.BASE_URL}Hariharan.pdf`} download="Hariharan.pdf">Resume</a><a className="btn o" href="#projects">View Projects</a></div>
          </div>
          <div className="visual"><Hero3D /><img className="ph" alt="Hariharan" src={photo} /></div>
        </section>

        <Section id="about" k="Introduction" title="Overview.">
          <p className="about">Full Stack Developer with hands-on experience building scalable, responsive web applications using the MERN stack. Proficient in developing RESTful APIs, authentication systems, and dynamic user interfaces. Adept at turning real-world problems into clean, maintainable code. Seeking an entry-level Software Developer or Full Stack Developer role to contribute to impactful digital products.</p>
          <div className="stats">{STATS.map(([n, l]) => <Tilt key={l}><b>{n}</b>{l}</Tilt>)}</div>
        </Section>

        <Section id="skills" k="What I work with" title="Tech Stack.">
          <div className="tech-filters" role="group" aria-label="Filter technologies by category">
            {TECH_CATEGORIES.map((category) => {
              const count = category === 'All'
                ? TECH_STACK.length
                : TECH_STACK.filter((skill) => skill.category === category).length
              return (
                <button
                  className={'tech-filter' + (activeTechCategory === category ? ' active' : '')}
                  type="button"
                  key={category}
                  aria-pressed={activeTechCategory === category}
                  onClick={() => {
                    setActiveTechCategory(category)
                    setShowAllSkills(false)
                  }}
                >
                  {category}<span>{count}</span>
                </button>
              )
            })}
          </div>
          <div className="tech-grid">
            {displayedTech.map((skill) => {
              const logo = L.find(([name]) => name === skill.logo)
              return (
                <Tilt key={skill.name} className="tech-card">
                  <span className="tech-category">{skill.category}</span>
                  <div className="tech-icon" aria-hidden="true">
                    {logo
                      ? <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: logo[1] }} />
                      : <span>{skill.mark}</span>}
                  </div>
                  <h3>{skill.name}</h3>
                </Tilt>
              )
            })}
          </div>
          {activeTechCategory === 'All' && visibleTech.length > 8 && (
            <div className="more-skills">
              <button
                className="more-skills-btn"
                type="button"
                onClick={() => setShowAllSkills((current) => !current)}
                aria-expanded={showAllSkills}
              >
                {showAllSkills ? 'Show fewer skills' : 'View all skills'}
                <span aria-hidden="true">{showAllSkills ? '−' : '+'}</span>
              </button>
            </div>
          )}
          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="chips">{SOFT_SKILLS.map((skill) => <span className="chip" key={skill}>{skill}</span>)}</div>
          </div>
        </Section>

        <Section id="work" k="What I have done so far" title="Experience.">
          <div className="tl">
            {JOBS.map(([role, co, desc]) => (
              <div key={role}><h3>{role}</h3><p>{co}</p>{desc && <p>{desc}</p>}</div>
            ))}
          </div>
        </Section>

        <Section id="projects" k="My work" title="Projects.">
          <div className="grid">
            {PROJECTS.map((p) => (
              <Tilt key={p.name} className={'pcard ' + p.cls}>
                <a className="eye" href={p.live || '#contact'} title="Live link" aria-label={'Live link for ' + p.name}
                  {...(p.live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><Eye /></a>
                <h3>{p.name}</h3>
                <p style={{ color: '#dfd9ff' }}>{p.sub}</p>
                <ul>{p.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                {p.tags.map((t) => <span className="tag" key={t}>#{t}</span>)}
              </Tilt>
            ))}
          </div>
          <div className="tilt" style={{ marginTop: 34 }}>
            <h3>Education</h3>
            <p style={{ color: '#dfd9ff', marginTop: 6 }}>B.Tech – Information Technology · 2022 – 2026</p>
            <p style={{ color: 'var(--mut)' }}>Pondicherry University – Raak College of Engineering and Technology, Puducherry · CGPA 8.00</p>
          </div>
        </Section>

        <Section id="contact" k="Get in touch" title="Send me a message.">
          <Contact />
        </Section>
      </main>
      <footer>© 2026 Hariharan · Full Stack Developer</footer>
    </>
  )
}
