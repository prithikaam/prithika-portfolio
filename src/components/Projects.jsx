import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: "Style Hub – Dress Buying Web Application",
    description: "Responsive fashion e-commerce platform for purchasing clothing products.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Vite", "MVC Architecture"],
    image: "/stylehub.jpg",
    demoLink: "https://style-hub-d07l.onrender.com",
    githubLink: "https://github.com/prithikaam/style-hub.git",
  },
  {
    id: 2,
    title: "Food Order Website",
    description: "Responsive food ordering platform to browse menus and place orders.",
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Node.js"],
    image: "/foodorder.jpg",
    demoLink: "https://prithikaam.github.io/FoodOrder.web/",
    githubLink: "https://github.com/prithikaam/FoodOrder.web.git",
  },
  {
    id: 3,
    title: "AI Agent Chatbot",
    description: "AI-powered chatbot that provides intelligent context-aware responses with real-time information retrieval.",
    tech: ["Python", "Flask", "React.js", "NLP", "REST APIs", "API Integration"],
    image: "/chatbot.jpg",
    demoLink: "#",
    githubLink: "https://github.com/prithikaam/Aria-ai-chatbot.git",
  },
  {
    id: 4,
    title: "AI Agent using Cursor",
    description: "Automated LinkedIn posting AI agent.",
    tech: ["Cursor IDE", "Python", "AI APIs", "Automation Tools"],
    image: "/ai-agent-cover.png",
    demoLink: "#",
    githubLink: "#",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="w-full min-h-screen py-20 bg-slate-50 dark:bg-darkNavy transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-12 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Projects</p>
          <p className="py-6 text-slate-600 dark:text-gray-400">Check out some of my recent work</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-60">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 z-20">
                  <a href={project.demoLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-primary flex justify-center items-center text-white hover:bg-white hover:text-primary transition-colors hover:scale-110">
                    <FaExternalLinkAlt size={20} />
                  </a>
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex justify-center items-center text-white hover:bg-white hover:text-slate-900 transition-colors hover:scale-110">
                    <FaGithub size={24} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-300 mb-6 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary dark:text-accent rounded-full border border-primary/20">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
