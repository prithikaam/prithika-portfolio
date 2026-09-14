import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: "AI Research Paper Chatbot",
    description: "An AI-powered chatbot that answers questions from uploaded research papers using Retrieval-Augmented Generation.",
    problem: "Researchers and students struggle to quickly find specific information within lengthy research papers.",
    solution: "Built a RAG-based chatbot that enables semantic search and context-aware question answering from uploaded PDF documents.",
    technologies: ["Python", "RAG", "Sentence Transformers", "FAISS", "Groq API", "Streamlit"],
    features: [
      "Semantic search",
      "Efficient document retrieval",
      "Context-aware answers",
      "PDF upload",
      "Natural language question answering"
    ],
    githubLink: "#",
    demoLink: "#"
  },
  {
    id: 2,
    title: "Style Hub – MERN E-Commerce Application",
    description: "A full-stack fashion e-commerce application for browsing and purchasing clothing products.",
    problem: "Need for a responsive e-commerce platform with seamless user experience and efficient product management.",
    solution: "Developed a complete MERN stack application with RESTful APIs, responsive UI, and MVC architecture.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
    features: [
      "Responsive user interface",
      "Product browsing",
      "RESTful APIs",
      "Product and user data management",
      "MVC architecture"
    ],
    githubLink: "https://github.com/prithikaam/style-hub.git",
    demoLink: "https://style-hub-d07l.onrender.com"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Real problems, clean architecture and practical solutions</p>
      </div>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="card p-8 card-hover">
            <h3 className="text-2xl font-bold text-text mb-3">{project.title}</h3>
            <p className="text-text2 mb-6">{project.description}</p>
            
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-sm font-semibold text-text mb-2">Problem</h4>
                <p className="text-text3 text-sm">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-text mb-2">Solution</h4>
                <p className="text-text3 text-sm">{project.solution}</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-text mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-sm text-text2 bg-surface2 border border-border rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-text mb-3">Key Features</h4>
              <ul className="text-text3 text-sm space-y-1">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 pt-4 border-t border-border">
              {project.githubLink !== "#" && (
                <a 
                  href={project.githubLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-sm font-medium text-text2 hover:text-accent transition-colors"
                >
                  <FaGithub size={16} /> GitHub
                </a>
              )}
              {project.demoLink !== "#" && (
                <a 
                  href={project.demoLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-sm font-medium text-text2 hover:text-accent transition-colors"
                >
                  <FaExternalLinkAlt size={14} /> Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
