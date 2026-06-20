import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const roles = ['Full Stack Developer', 'React Engineer', 'Go & Python Backend Dev', 'AI/LLM Engineer', 'AWS Cloud Learner']
    let roleIdx = 0, charIdx = 0, deleting = false
    const el = titleRef.current

    function type() {
      const current = roles[roleIdx]
      if (!deleting) {
        el.textContent = current.slice(0, ++charIdx)
        if (charIdx === current.length) {
          deleting = true
          setTimeout(type, 2000)
          return
        }
      } else {
        el.textContent = current.slice(0, --charIdx)
        if (charIdx === 0) {
          deleting = false
          roleIdx = (roleIdx + 1) % roles.length
        }
      }
      setTimeout(type, deleting ? 40 : 80)
    }
    type()
  }, [])

  return (
    <section id="hero" className="section hero visible">
      <div className="hero-content">
        <div className="hero-badge">Available for opportunities</div>
        <h1 className="hero-name">
          Hi, I'm <span className="gradient-text">Harideesha Jegadeesan</span>
        </h1>
        <div className="hero-role-wrapper">
          <span ref={titleRef} className="hero-role" />
          <span className="cursor">|</span>
        </div>
        <p className="hero-desc">
          AI analyst with 2.5+ years building robust React applications,
          scalable APIs in Go &amp; Python, and AI-powered solutions using LLMs,
          RAG, and AWS Bedrock. I follow a structured approach — define, design,
          develop, deploy — to deliver high-accuracy products.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">2.5+</span>
            <span className="stat-label">Years Exp</span>
          </div>
          <div className="stat">
            <span className="stat-num">10+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat">
            <span className="stat-num">5+</span>
            <span className="stat-label">Technologies</span>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="code-window">
          <div className="code-dots"><span /><span /><span /></div>
          <pre className="code-block"><code>{`const developer = {
  name: "Harideesha Jegadeesan",
  role: "AI analyst",
  skills: {
    frontend: ["React.js"],
    backend: ["Golang", "Python"],
    ai: ["LLM", "RAG", "Bedrock"],
    db: ["PostgreSQL", "MySQL"],
    cloud: ["AWS", "EC2", "S3"]
  },
  approach: "Define → Design → Dev → Deploy"
};`}</code></pre>
        </div>
      </div>
    </section>
  )
}
