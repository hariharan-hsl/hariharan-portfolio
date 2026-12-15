import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import photo from './assets/profile.jpg'
import { L } from './logos'


/* EDIT YOUR DATA HERE  */
const EMAIL = 'hariharanhsl366@gmail.com'
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`
const WORDS = ['Full Stack Developer', 'MERN Stack Developer', 'React.js Developer', 'UI/UX Enthusiast']
const NAV = [['about', 'About'], ['skills', 'Skills'], ['work', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']]
const STATS = [['6', 'Internships'], ['6', 'Projects Built'], ['8.00', 'CGPA'], ['2026', 'B.Tech Graduate']]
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
  ['MERN Full Stack Development Intern', 'Relie-Tech Â· Pondicherry', 'Gaining practical knowledge in MongoDB, Express.js, Node.js and React.js for full-stack development.'],
  ['JavaScript Intern', 'BrightTech'],
  ['UI/UX Design Intern', 'Highkon Medias'],
  ['React.js Intern', 'NoviTech'],
  ['Python Intern', 'HTGE-Technology'],
  ['Frontend Development Intern', 'Valvanet-Technology'],
]
// live: paste your deployed project URL to activate the eye button
const PROJECTS = [
  { cls: 'p1', name: 'BlueShell', sub: 'E-Commerce Platform', live: 'https://blue-shell-main-mhix.vercel.app/',
    pts: ['Product browsing, order management and inventory tracking', 'REST APIs with Node.js, Express.js and Mongoose', 'JWT authentication with role-based authorization', 'Stock validation and order status tracking'],
    tags: ['react', 'tailwind', 'node', 'mongodb', 'jwt'] },
  { cls: 'p2', name: 'FlixStream', sub: 'OTT Streaming Platform', live: 'https://flixstream-ott-project.vercel.app/',
    pts: ['Responsive React interface for browsing content', 'Frontend connected to Node.js and Express.js REST APIs', 'Content data managed in MongoDB'],
    tags: ['mongodb', 'express', 'react', 'node'] },
  { cls: 'p4', name: 'Stock Prediction', sub: 'Machine Learning Project', live: '',
    pts: ['Predicts stock price trends from historical market data', 'Data preprocessing, model training and evaluation in Python', 'Visualises actual vs predicted prices'],
    tags: ['python', 'machinelearning', 'datavisualization'] },
  { cls: 'p5', name: 'Brain Tumor Detection', sub: 'Deep Learning Project', live: '',
    pts: ['Classifies brain MRI images to detect tumors', 'Image preprocessing and CNN-based model training', 'Evaluates model accuracy on test images'],
    tags: ['python', 'deeplearning', 'cnn'] },
  { cls: 'p6', name: 'House Construction', sub: 'Construction Management Platform', live: 'https://econext-greenhouse.vercel.app/',
    pts: ['Browse house construction plans and project services', 'Manage construction projects, materials and customer requirements', 'Track project updates through a responsive React interface', 'REST APIs and project data managed with Node.js and MongoDB'],
    tags: ['react', 'tailwind', 'node', 'mongodb'] },
  { cls: 'p7', name: 'HealthCare+', sub: 'Healthcare Appointment Platform', live: 'https://healthcare-roan-rho.vercel.app/',
    pts: ['Find top doctors and browse healthcare professionals', 'Book appointments online through a responsive interface', 'Manage health-related appointments and patient information', 'Connected to a backend API for healthcare data'],
    tags: ['react', 'healthcare', 'restapi', 'responsive'] },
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
  const cls = 'rv' + (id === 'projects' ? ' projects-media' : '')
  return (
    <section id={id} ref={r} className={cls}>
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
          <label>Your Name<input name="name" required value={f.n} onChange={set('n')} placeholder="Whatâ€™s your name?" /></label>
          <label>Your Email<input name="email" type="email" required value={f.e} onChange={set('e')} placeholder="Whatâ€™s your email?" /></label>
          <label>Your Message<textarea name="message" rows="5" required value={f.m} onChange={set('m')} placeholder="What would you like to say?" /></label>
          <button className="btn" type="submit" disabled={isSending}>{isSending ? 'Sendingâ€¦' : 'Send'}</button>
        </form>
        <div className="info tilt">
          <h3>Letâ€™s talk</h3>
          <a href="tel:+919360242015">ðŸ“ž +91 9360242015</a>
          <a href={GMAIL_LINK} target="_blank" rel="noopener noreferrer">âœ‰ï¸ {EMAIL}</a>
          <a href="https://linkedin.com/in/hariharan2619" target="_blank" rel="noopener noreferrer">ðŸ”— linkedin.com/in/hariharan2619</a>
          <a href="https://github.com/hariharan-hsl/" target="_blank" rel="noopener noreferrer">ðŸ’» github.com/hariharan-hsl</a>
        </div>
      </div>
      <div className={'toast' + (notice ? ' show' : '') + (notice && notice.type === 'error' ? ' error' : '')} role="status" aria-live="polite">
        <span>{notice && notice.type === 'error' ? '!' : 'âœ“'}</span>{notice ? notice.message : ''}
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
            <h1>Hi, Iâ€™m <span>Hariharan</span></h1>
            <p className="sub"><span className="cur">{typed}</span></p>
            <p className="about" style={{ fontSize: 15 }}>I build scalable, responsive web apps with the MERN stack: clean APIs, secure authentication and dynamic UIs.</p>
            <div className="btns"><a className="btn" href={`${import.meta.env.BASE_URL}Hariharan.pdf`} download="Hariharan.pdf">Resume</a><a className="btn o" href="#projects">View Projects</a></div>
            <div className="social-links" aria-label="Profile links">
              <a className="social-link linkedin" href="https://linkedin.com/in/hariharan2619" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.23 0Z" /></svg>
                <span>LinkedIn</span>
              </a>
              <a className="social-link github" href="https://github.com/hariharan-hsl/" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
                <span>GitHub</span>
              </a>
              <a className="social-link email" href={GMAIL_LINK} target="_blank" rel="noopener noreferrer" aria-label="Email Hariharan with Gmail">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 17V7A1.5 1.5 0 0 1 3 5.5Z" /><path d="m2.5 7 9.5 7L21.5 7" /></svg>
                <span>Email</span>
              </a>
            </div>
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
                <span aria-hidden="true">{showAllSkills ? 'âˆ’' : '+'}</span>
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

        <Section id="projects" k="Selected work" title={<>Projects I&apos;m <span>proud of</span></>}>
          <div className="project-grid">
            {PROJECTS.map((p, index) => (
              <Tilt key={p.name} className={'project-card ' + p.cls}>
                <div className="project-image">
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-status">{p.live ? 'Live project' : 'Case study'}</span>
                </div>
                <div className="project-body">
                  <p className="project-subtitle">{p.sub}</p>
                  <div className="project-title-row">
                    <h3>{p.name}</h3>
                    <a className="project-link" href={p.live || '#contact'}
                      {...(p.live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={`Open ${p.name}`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </a>
                  </div>
                  <p className="project-description">{p.pts[0]}.</p>
                  <div className="project-tags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
          <div className="tilt" style={{ marginTop: 34 }}>
            <h3>Education</h3>
            <p style={{ color: '#dfd9ff', marginTop: 6 }}>B.Tech â€“ Information Technology Â· 2022 â€“ 2026</p>
            <p style={{ color: 'var(--mut)' }}>Pondicherry University â€“ Raak College of Engineering and Technology, Puducherry Â· CGPA 8.00</p>
          </div>
        </Section>

        <Section id="contact" k="Get in touch" title="Send me a message.">
          <Contact />
        </Section>
      </main>
      <footer>Â© 2026 Hariharan Â· Full Stack Developer</footer>
    </>
  )
}
