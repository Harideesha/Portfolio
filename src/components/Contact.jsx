import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <span className="section-label">Get In Touch</span>
      <h2 className="section-title">Let's Connect</h2>

      <div className="contact-simple">
        <p className="contact-desc">
          I'm actively looking for new opportunities and would love to hear from you.
          Whether you have a question, a project idea, or just want to say hi — reach out through any of the links below.
        </p>

        <div className="contact-links-row">
          <a href="mailto:harideesha@gmail.com" className="contact-link glass-card" aria-label="Email">
            <span className="contact-icon">📧</span>
            <div>
              <span className="contact-link-label">Email</span>
              <span className="contact-link-value">harideesha@gmail.com</span>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/harideesha-mj-037a6b217/" target="_blank" rel="noopener noreferrer" className="contact-link glass-card" aria-label="LinkedIn">
            <span className="contact-icon">💼</span>
            <div>
              <span className="contact-link-label">LinkedIn</span>
              <span className="contact-link-value">linkedin.com/in/harideesha-mj</span>
            </div>
          </a>
          <a href="https://github.com/Harideesha" target="_blank" rel="noopener noreferrer" className="contact-link glass-card" aria-label="GitHub">
            <span className="contact-icon">🐙</span>
            <div>
              <span className="contact-link-label">GitHub</span>
              <span className="contact-link-value">github.com/Harideesha</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
