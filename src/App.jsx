import './App.css'

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4.2 10h11.6M10.1 4.4l5.7 5.6-5.7 5.6" />
  </svg>
)

function App() {
  return (
    <main className="landing">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Forma home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>forma</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#story">Our story</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <a className="nav-cta" href="#get-started">Get started <Arrow /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A calmer way to create</div>
          <h1>Make room<br />for <span>good work.</span></h1>
          <p className="hero-description">Bring your projects, people, and plans into one clear space. Less busywork, more of the work you love.</p>
          <div className="hero-actions" id="get-started">
            <a className="button button-primary" href="mailto:hello@forma.example">Try Forma free <Arrow /></a>
            <a className="text-link" href="#features">See how it works <span>↓</span></a>
          </div>
          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>K</span></div>
            <p><strong>Loved by thoughtful teams</strong><br />★★★★★ <span>4.9 from 2,000+ makers</span></p>
          </div>
        </div>

        <div className="hero-art" aria-label="A preview of the Forma project workspace">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✳</div>
          <div className="workspace-card">
            <div className="workspace-top"><div className="window-dots"><i /><i /><i /></div><span>MONDAY, MAY 20</span><div className="profile-dot">S</div></div>
            <div className="workspace-content">
              <div className="greeting">GOOD MORNING, SAM</div>
              <h2>Your week,<br />in a good place.</h2>
              <div className="workspace-meta"><span>YOUR PROJECTS</span><span>View all ↗</span></div>
              <div className="project-row"><div className="project-icon coral">✳</div><div className="project-name"><strong>Summer campaign</strong><span>Brand &amp; marketing</span></div><div className="project-avatars"><b>J</b><b>L</b><b>+2</b></div><div className="progress"><i style={{ width: '72%' }} /></div><span className="progress-label">72%</span></div>
              <div className="project-row"><div className="project-icon lavender">◒</div><div className="project-name"><strong>Website refresh</strong><span>Product design</span></div><div className="project-avatars"><b>M</b><b>S</b><b>+1</b></div><div className="progress"><i style={{ width: '48%' }} /></div><span className="progress-label">48%</span></div>
              <div className="today-card"><span className="today-icon">✦</span><div><strong>A little space to think</strong><span>You have 2 focus hours today</span></div><span className="today-arrow">↗</span></div>
            </div>
          </div>
          <div className="floating-note"><span>✦</span><div><strong>Nice momentum!</strong><small>3 tasks wrapped up today</small></div></div>
          <div className="floating-stamp"><span>WORK<br />IN FLOW</span><i>✳</i></div>
        </div>
      </section>

      <section className="trusted" id="story"><span>GOOD WORK HAPPENS HERE</span><div className="trusted-logos"><b className="wordmark-serif">kinfolk</b><b className="wordmark-wide">FIELDNOTES</b><b className="wordmark-serif italic">morrow</b><b className="wordmark-sans">OFFSCRIPT</b><b className="wordmark-serif">Sunday Co.</b></div></section>
      <footer id="features"><p>Thoughtfully made for the work that matters.</p><a id="pricing" href="mailto:hello@forma.example">Come make something good <Arrow /></a></footer>
    </main>
  )
}

export default App
