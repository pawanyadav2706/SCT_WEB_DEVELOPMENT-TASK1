import { useEffect, useState } from 'react'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'contact', label: 'Contact' },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
      const sections = document.querySelectorAll('section[id]')
      const current = Array.from(sections).find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= window.innerHeight * 0.35 && rect.bottom >= 140
      })
      if (current?.id) {
        setActiveSection(current.id)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app-shell">
      <header className={`topbar ${scrolled ? 'topbar-scrolled' : ''}`}>
        <div className="brand">SkillCraft</div>
        <nav className="navbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <div className="hero-badge">TASK 01</div>
            <h1>Landing page for your internship task</h1>
            <p>
              A clean landing page with a fixed menu, smooth scrolling, and simple card sections.
              It is ready to be used in your internship project.
            </p>
            <div className="hero-actions">
              <button type="button" className="primary" onClick={() => scrollTo('features')}>
                See features
              </button>
              <button type="button" className="secondary" onClick={() => scrollTo('contact')}>
                Contact
              </button>
            </div>
          </div>
          <div className="hero-panel">
            <div className="panel-card card-large">
              <span>Interactive Menu</span>
              <strong>Hover states + active link highlights</strong>
            </div>
            <div className="panel-card card-small">
              <span>Always visible</span>
              <strong>Nav stays fixed while scrolling</strong>
            </div>
          </div>
        </section>

        <section id="about" className="section-section">
          <div className="section-head">
            <p className="section-label">About Task 01</p>
            <h2>Designed for clarity and impact</h2>
          </div>
          <div className="feature-grid">
            <div className="feature-item">
              <h3>Modern layout</h3>
              <p>Clean sections, strong typography, and refined spacing make the page easy to scan.</p>
            </div>
            <div className="feature-item">
              <h3>Responsive design</h3>
              <p>The content adapts well across desktop, tablet, and mobile screens.</p>
            </div>
            <div className="feature-item">
              <h3>Professional palette</h3>
              <p>Dark gradient backgrounds and bright accent colors create a premium feel.</p>
            </div>
          </div>
        </section>

        <section id="features" className="section-section section-alt">
          <div className="section-head">
            <p className="section-label">Page features</p>
            <h2>Everything the task asks for</h2>
          </div>
          <div className="feature-grid">
            <div className="feature-item">
              <h3>Sticky navigation</h3>
              <p>Users always have access to the menu while browsing.</p>
            </div>
            <div className="feature-item">
              <h3>Hover interactions</h3>
              <p>Menu buttons animate subtly on hover for a polished user experience.</p>
            </div>
            <div className="feature-item">
              <h3>Scroll detection</h3>
              <p>The active section updates automatically as you scroll.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section-section contact-section">
          <div className="contact-card">
            <p className="section-label">Get started</p>
            <h2>Use this page for your internship task</h2>
            <p>
              The layout is easy to edit and already includes the fixed menu, smooth scrolling,
              and clean section design you need.
            </p>
            <button type="button" className="primary" onClick={() => window.alert('Great choice!')}>
              Start now
            </button>
          </div>
        </section>
      </main>

      <style>{`
        :root {
          color-scheme: dark;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0b1223;
          color: #eef2f7;
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          min-height: 100vh;
          background: radial-gradient(circle at top left, rgba(88, 170, 255, 0.15), transparent 24%),
            radial-gradient(circle at bottom right, rgba(179, 90, 255, 0.14), transparent 28%),
            #0b1223;
        }

        .app-shell {
          min-height: 100vh;
          overflow-x: hidden;
        }

        .topbar {
          position: fixed;
          inset: 0 auto auto 0;
          z-index: 50;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 36px;
          gap: 16px;
          background: transparent;
          transition: background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease;
        }

        .topbar-scrolled {
          background: rgba(6, 12, 28, 0.88);
          box-shadow: 0 22px 60px rgba(0, 0, 0, 0.22);
          backdrop-filter: blur(16px);
        }

        .brand {
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #79c7ff;
        }

        .navbar {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .nav-link {
          border: none;
          background: rgba(255, 255, 255, 0.06);
          color: #dce6f4;
          padding: 10px 16px;
          border-radius: 999px;
          cursor: pointer;
          font-weight: 600;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #fff;
          background: rgba(121, 199, 255, 0.18);
          transform: translateY(-1px);
        }

        main {
          padding-top: 112px;
        }

        .hero-section {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(260px, 1fr);
          align-items: center;
          gap: 40px;
          padding: 100px 36px 80px;
        }

        .hero-copy {
          max-width: 660px;
        }

        .hero-badge {
          display: inline-flex;
          padding: 12px 18px;
          border-radius: 999px;
          background: rgba(121, 199, 255, 0.14);
          color: #a5e0ff;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-size: 0.82rem;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .hero-copy h1 {
          margin: 0;
          font-size: clamp(3.2rem, 5vw, 4.8rem);
          line-height: 0.98;
          letter-spacing: -0.04em;
          color: #fafcff;
        }

        .hero-copy p {
          margin: 26px 0 0;
          max-width: 540px;
          color: #d7e2f5;
          line-height: 1.8;
          font-size: 1rem;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 36px;
        }

        .hero-actions button {
          border: none;
          border-radius: 999px;
          padding: 14px 26px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }

        .hero-actions .primary {
          background: #79c7ff;
          color: #081629;
        }

        .hero-actions .secondary {
          background: rgba(255, 255, 255, 0.08);
          color: #e9eef9;
          border: 1px solid rgba(255, 255, 255, 0.14);
        }

        .hero-actions button:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 30px rgba(121, 199, 255, 0.2);
        }

        .hero-panel {
          display: grid;
          gap: 22px;
        }

        .panel-card {
          padding: 28px;
          border-radius: 28px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 26px 60px rgba(0, 0, 0, 0.16);
        }

        .card-large {
          min-height: 220px;
        }

        .panel-card span {
          display: inline-block;
          color: #a2cbff;
          font-size: 0.82rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .panel-card strong {
          display: block;
          color: #f9fbff;
          font-size: 1.25rem;
          line-height: 1.45;
        }

        .section-section {
          padding: 80px 36px;
        }

        .section-head {
          max-width: 680px;
        }

        .section-label {
          margin: 0 0 14px;
          color: #7be1ff;
          font-size: 0.82rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 700;
        }

        .section-head h2 {
          margin: 0;
          font-size: clamp(2.4rem, 3vw, 3.4rem);
          line-height: 1.05;
          color: #fdfcff;
        }

        .feature-grid {
          display: grid;
          gap: 20px;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          margin-top: 40px;
        }

        .feature-item {
          padding: 26px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #e5ebf7;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .feature-item:hover {
          transform: translateY(-4px);
          border-color: rgba(121, 199, 255, 0.22);
        }

        .feature-item h3 {
          margin: 0 0 12px;
          font-size: 1.1rem;
          color: #fff;
        }

        .feature-item p {
          margin: 0;
          line-height: 1.8;
          color: #cdd7ea;
        }

        .section-alt {
          background: rgba(255, 255, 255, 0.02);
        }

        .contact-section {
          display: flex;
          justify-content: center;
          padding: 80px 36px 100px;
        }

        .contact-card {
          max-width: 680px;
          width: 100%;
          padding: 42px 36px;
          border-radius: 32px;
          background: rgba(42, 54, 89, 0.95);
          border: 1px solid rgba(121, 199, 255, 0.12);
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.2);
        }

        .contact-card h2 {
          margin: 0 0 18px;
          font-size: clamp(2rem, 3vw, 3.2rem);
          color: #f8fbff;
        }

        .contact-card p {
          margin: 0 0 32px;
          line-height: 1.8;
          color: #d7e2f7;
        }

        .contact-card .primary {
          width: max-content;
          background: #79c7ff;
          color: #081629;
          padding: 14px 28px;
        }

        @media (max-width: 1024px) {
          .hero-section {
            grid-template-columns: 1fr;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .section-section {
            padding: 70px 24px;
          }
        }

        @media (max-width: 720px) {
          .topbar {
            flex-direction: column;
            align-items: stretch;
            padding: 18px 20px;
          }

          .hero-section {
            padding: 80px 20px 60px;
          }

          .panel-card {
            width: 100%;
          }

          .feature-grid {
            gap: 18px;
          }

          .contact-section {
            padding: 60px 20px 80px;
          }
        }
      `}</style>
    </div>
  )
}

export default App
