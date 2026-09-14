import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Style Hub',
    image: '/stylehub.png',
    description: 'A full-stack fashion e-commerce application built to provide a seamless online shopping experience. The application includes responsive product browsing, structured backend APIs, and efficient product and user data management.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'REST APIs'],
    githubLink: 'https://github.com/prithikaam/style-hub.git',
    demoLink: 'https://style-hub-d07l.onrender.com/'
  },
  {
    id: 2,
    title: 'Research Paper Q&A Bot',
    image: '/chatbot.png',
    description: 'An AI-powered research paper question-answering application that allows users to upload PDF documents and ask questions in natural language. The system uses semantic search and Retrieval-Augmented Generation to retrieve relevant information and generate context-aware answers.',
    technologies: ['Python', 'RAG', 'Sentence Transformers', 'FAISS', 'Groq API', 'Streamlit'],
    githubLink: 'https://github.com/prithikaam/research-paper-qa-bot.git',
    demoLink: ''
  },
  {
    id: 3,
    title: 'TrustShield-AI',
    image: '/trustshield.png',
    description: 'An AI-powered cybersecurity project focused on exploring intelligent security solutions and improving digital trust through modern AI technologies.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Gemini API', 'Recharts', 'Vercel'],
    githubLink: 'https://github.com/prithikaam/TrustShield-AI.git',
    demoLink: 'https://trust-shield-ai-eight.vercel.app/'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Real problems, clean architecture and practical solutions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article key={project.id} className="card overflow-hidden flex flex-col h-full">
            <div className="relative h-56 overflow-hidden bg-surface2 group">
              <img src={project.image} alt={`${project.title} project cover`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-5">
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} GitHub repository`} className="w-11 h-11 rounded-full border border-white/40 bg-black/60 text-white flex items-center justify-center hover:text-accent hover:border-accent">
                  <FaGithub size={20} />
                </a>
                {project.demoLink ? (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live demo`} className="w-11 h-11 rounded-full border border-white/40 bg-black/60 text-white flex items-center justify-center hover:text-accent hover:border-accent">
                    <FaExternalLinkAlt size={17} />
                  </a>
                ) : (
                  <span aria-label="Live demo link not available" title="Live demo link not available" className="w-11 h-11 rounded-full border border-white/20 bg-black/40 text-text3 flex items-center justify-center">
                    <FaExternalLinkAlt size={17} />
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs uppercase tracking-wider text-accent mb-2">{project.category}</p>
              <h3 className="text-xl font-bold text-accent mb-3">{project.title}</h3>
              <p className="text-text2 text-sm leading-relaxed mb-6">{project.description}</p>
              <div className="mt-auto">
                <h4 className="text-sm font-semibold text-text mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="px-3 py-1.5 text-xs text-text2 bg-surface2 border border-border rounded">{technology}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <a
          href="https://github.com/prithikaam"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          <FaGithub size={17} />
          Explore More Projects
        </a>
      </div>
    </section>
  );
};

export default Projects;
