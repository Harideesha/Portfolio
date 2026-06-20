import './Experience.css'

/*
  ✏️ EDIT YOUR EXPERIENCE HERE
  Add your real work experience entries below.
*/
const experiences = [
  {
    role: 'AI Analyst',
    company: 'ZEB (via Avasoft)',
    period: 'Apr 2025 — Present',
    description: [
      'Implemented LLM integrations, RAG pipelines, and chatbot solutions for client projects',
      'Built intelligent document processing (IDP) workflows using AWS Bedrock Data Automation',
      'Developed AI agents using Pydantic for structured, reliable automation',
      'Created analysis and summary generation systems delivering high-accuracy outputs',
      'Worked directly with clients to gather requirements and define solution architecture',
    ],
    tags: ['LLM', 'RAG', 'AWS Bedrock', 'Pydantic', 'Python', 'IDP'],
  },
  {
    role: 'AI analyst',
    company: 'Avasoft',
    period: 'Apr 2024 — Mar 2025',
    description: [
      'Built robust frontend applications using React.js for production environments',
      'Developed backend REST APIs in Golang and Python with CRUD operations',
      'Worked with PostgreSQL and MySQL databases for data persistence',
      'Followed structured delivery process: define → design → develop → deploy',
      'Collaborated with cross-functional teams and participated in client discussions',
    ],
    tags: ['React', 'Golang', 'Python', 'PostgreSQL', 'MySQL', 'REST API'],
  },
  {
    role: 'Trainee Engineer',
    company: 'Avasoft',
    period: 'Oct 2023 — Mar 2024',
    description: [
      'Learned and applied React.js for frontend development',
      'Built foundational backend skills in Golang and Python',
      'Developed CRUD APIs and worked with relational databases',
      'Gained understanding of HTML, CSS, and responsive design principles',
      'Promoted to AI analyst after 6 months based on performance',
    ],
    tags: ['React', 'Golang', 'Python', 'HTML/CSS', 'Git'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <span className="section-label">Career</span>
      <h2 className="section-title">Work Experience</h2>

      <div className="timeline">
        {experiences.map((exp, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content glass-card">
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              <ul className="exp-list">
                {exp.description.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
              <div className="exp-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
