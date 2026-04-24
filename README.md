# Experiment 2: Design UI using Component Libraries

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
</div>

## Project Overview

This repository contains the codebase for **Design UI using Component Libraries**, implemented as part of the College Experiment of Full Stack 2 curriculum. The objective of this experiment is to leverage modern user interface patterns (such as Glassmorphism and CSS Grid) to create premium, responsive user experiences.

## Architecture & Data Flow

```mermaid
graph TD;
    A[Base Layout] --> B[Navigation Bar]
    A --> C[Hero Section]
    A --> D[Features Grid]
    C --> E[Glassmorphism UI Elements]
    D --> F[Interactive Cards]
```

## Core Components

| Component | Responsibility | Technologies Used |
|-----------|----------------|-------------------|
| `App.tsx` | Main application structure and semantic HTML tags | React, JSX |
| `App.css` | Styling definitions containing Grid, Flexbox, and Glass effects | CSS |
| `vite.config.ts` | Development server configuration | Vite |

## Key Features

- **Modern Aesthetics**: Utilizes glassmorphism, gradients, and custom animations.
- **Responsive Layouts**: Fully responsive grid and flexbox implementations.
- **Micro-interactions**: Hover effects and scaling transitions to improve engagement.
- **Semantic Structure**: Clean HTML5 sectioning for accessibility and maintainability.

## Getting Started

### Prerequisites
- Node.js (v16 or higher)

### Installation
```bash
npm install
npm run dev
```


## Source Code (`App.tsx`)

```tsx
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

```
