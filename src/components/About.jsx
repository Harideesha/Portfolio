import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <span className="section-label">About Me</span>
      <h2 className="section-title">Who I Am</h2>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a AI analyst with 2.5+ years of experience building
            production-grade web applications and AI-powered solutions. I work
            directly with clients to gather requirements and translate them into
            high-accuracy, robust products.
          </p>
          <p>
            On the frontend I build with React.js. On the backend I develop
            CRUD APIs and microservices in Golang and Python with PostgreSQL
            and MySQL. I've also built AI stacks — LLM implementations, chatbots,
            RAG pipelines, analysis/summary generation, and intelligent document
            processing using AWS Bedrock and Pydantic AI agents.
          </p>
          <p>
            I follow a structured delivery approach — define, design, develop,
            deploy — and I'm currently deepening my cloud skills across AWS
            services like EC2, VPC, S3, Lambda, and EKS.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card glass-card">
            <div className="detail-icon">🎯</div>
            <h3>Frontend</h3>
            <p>React.js, JavaScript/ES6+, building robust web applications with good HTML/CSS understanding</p>
          </div>
          <div className="detail-card glass-card">
            <div className="detail-icon">⚙️</div>
            <h3>Backend & APIs</h3>
            <p>Golang, Python, REST APIs, CRUD operations, PostgreSQL, MySQL</p>
          </div>
          <div className="detail-card glass-card">
            <div className="detail-icon">🤖</div>
            <h3>AI / ML</h3>
            <p>LLM integration, RAG, Chatbots, IDP, AWS Bedrock, Pydantic AI Agents, Summary generation</p>
          </div>
          <div className="detail-card glass-card">
            <div className="detail-icon">☁️</div>
            <h3>Cloud & Process</h3>
            <p>AWS (EC2, VPC, S3, Lambda, EKS), client collaboration, define → design → develop → deploy</p>
          </div>
        </div>
      </div>
    </section>
  )
}
