import './Projects.css'

const projects = [
  {
    title: 'Student Enrollment Registry',
    description:
      'Full-stack admin application for managing student enrollments in a teaching centre. CRUD operations for students, courses, and enrollments with search/filter, pagination, CSV export, and bulk enrollment support.',
    tags: ['React', 'Golang', 'Gin', 'PostgreSQL', 'REST API'],
    github: 'https://github.com/Harideesha/student-enrollment-registry',
    live: null,
    featured: true,
    highlights: ['REST API Design', 'Relational DB', 'Clean Architecture'],
  },
  {
    title: 'Smart Resume Analyzer',
    description:
      'AI-powered resume analysis tool. Upload a resume PDF and the LLM extracts skills, experience, and gaps. Paste a job description to get a match score with improvement suggestions and missing keywords.',
    tags: ['React', 'Python', 'FastAPI', 'Groq', 'Llama 3.3', 'PyPDF2'],
    github: 'https://github.com/Harideesha/smart-resume-analyzer',
    live: null,
    featured: true,
    highlights: ['Document Parsing', 'Prompt Engineering', 'Practical AI'],
  },
  {
    title: 'IDP Pipeline & Chatbot',
    description:
      'Intelligent Document Processing pipeline — upload invoices, receipts, or forms to extract structured data (name, amount, date, line items). Includes a dashboard with processing status and accuracy metrics, plus a chatbot sidebar to ask questions about uploaded documents.',
    tags: ['React', 'Python', 'FastAPI', 'Groq', 'Pydantic', 'Tesseract', 'PyPDF2'],
    github: 'https://github.com/Harideesha/idp-pipeline-chatbot',
    live: null,
    featured: true,
    highlights: ['IDP', 'Structured Extraction', 'LLM Chatbot', 'Validation Pipeline'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <span className="section-label">Portfolio</span>
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card glass-card featured">
            <div className="featured-badge">Featured</div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-highlights">
              {project.highlights.map((h) => (
                <span key={h} className="highlight-chip">{h}</span>
              ))}
            </div>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`${project.title} GitHub`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  Code
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`${project.title} live demo`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Live
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
