import './App.css';

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">DESIGN<span>LAB</span></div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Features</li>
          <li>Showcase</li>
          <li>Contact</li>
        </ul>
        <button className="btn btn-primary">Get Started</button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Design Excellence <br/><span>Reimagined</span></h1>
          <p>Experiment 2: Leveraging modern UI patterns and component design for premium user experiences.</p>
          <div className="hero-btns">
            <button className="btn btn-primary">Explore Work</button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="blob"></div>
          <div className="glass-card">
            <h3>Modern UI</h3>
            <div className="progress-bar">
              <div className="progress" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="icon">✦</div>
          <h3>Grid Layout</h3>
          <p>Clean and responsive layout design using CSS Grid and Flexbox.</p>
        </div>
        <div className="feature-card">
          <div className="icon">✧</div>
          <h3>Micro-interactions</h3>
          <p>Subtle animations that enhance the user experience and engagement.</p>
        </div>
        <div className="feature-card active">
          <div className="icon">❂</div>
          <h3>Glassmorphism</h3>
          <p>Modern aesthetic with frosted glass effects and vibrant gradients.</p>
        </div>
      </section>
    </div>
  );
}

export default App;
