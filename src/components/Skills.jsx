import './Skills.css'

/*
  ✏️ EDIT YOUR SKILLS HERE
  Add/remove/modify categories and individual skills as needed.
  level: percentage (0-100) shown as progress bar
*/
const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'JavaScript / ES6+', level: 85 },
      { name: 'HTML5 & CSS3', level: 65 },
      { name: 'State Management', level: 80 },
      { name: 'Responsive Design', level: 68 },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: '⚙️',
    skills: [
      { name: 'Golang', level: 85 },
      { name: 'Python', level: 85 },
      { name: 'REST API / CRUD', level: 90 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 78 },
    ],
  },
  {
    title: 'AI / ML',
    icon: '🤖',
    skills: [
      { name: 'LLM Implementation', level: 82 },
      { name: 'RAG Pipelines', level: 80 },
      { name: 'Chatbot Development', level: 82 },
      { name: 'AWS Bedrock / BDA', level: 78 },
      { name: 'Pydantic AI Agents', level: 75 },
      { name: 'IDP / Document Processing', level: 78 },
      { name: 'Analysis & Summary Generation', level: 80 },
    ],
  },
  {
    title: 'Cloud & Tools',
    icon: '☁️',
    skills: [
      { name: 'AWS (EC2, S3, Lambda)', level: 60 },
      { name: 'AWS (VPC, EKS)', level: 50 },
      { name: 'Git & GitHub', level: 88 },
      { name: 'Docker', level: 55 },
      { name: 'Client Collaboration', level: 85 },
      { name: 'Agile / Structured Delivery', level: 82 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <span className="section-label">Expertise</span>
      <h2 className="section-title">Skills & Technologies</h2>

      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="skill-category glass-card">
            <div className="skill-cat-header">
              <span className="skill-cat-icon">{cat.icon}</span>
              <h3>{cat.title}</h3>
            </div>
            <div className="skill-list">
              {cat.skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-fill"
                      style={{ '--fill-width': `${skill.level}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
