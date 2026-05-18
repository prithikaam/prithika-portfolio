import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
  FaPython, FaDocker, FaAws, FaGithub, FaLinux 
} from 'react-icons/fa';
import { 
  SiExpress, SiMongodb, SiMysql, SiCplusplus, 
  SiJenkins, SiLangchain, SiN8N 
} from 'react-icons/si';
import { BsRobot } from 'react-icons/bs';

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" /> },
      { name: "JavaScript", icon: <FaJs className="text-[#F7DF1E]" /> },
      { name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
      { name: "Responsive Design", icon: <div className="text-xl">📱</div> },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-gray-600 dark:text-gray-300" /> },
      { name: "REST APIs", icon: <div className="text-xl">🔌</div> },
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "SQL", icon: <SiMysql className="text-[#4479A1]" /> },
    ]
  },
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
      { name: "C++", icon: <SiCplusplus className="text-[#00599C]" /> },
      { name: "JavaScript", icon: <FaJs className="text-[#F7DF1E]" /> },
    ]
  },
  {
    title: "AI & Automation",
    skills: [
      { name: "Prompt Engineering", icon: <div className="text-xl">✍️</div> },
      { name: "AI Agents", icon: <BsRobot className="text-primary" /> },
      { name: "LangChain", icon: <SiLangchain className="text-green-600" /> },
      { name: "n8n", icon: <SiN8N className="text-[#FF6D5A]" /> },
      { name: "LLM Fundamentals", icon: <div className="text-xl">🧠</div> },
      { name: "API Integration", icon: <div className="text-xl">🔄</div> },
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <div className="text-xl">🌲</div> },
      { name: "GitHub", icon: <FaGithub className="text-gray-800 dark:text-white" /> },
      { name: "Docker", icon: <FaDocker className="text-[#2496ED]" /> },
      { name: "Jenkins", icon: <SiJenkins className="text-[#D33833]" /> },
      { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
      { name: "Linux", icon: <FaLinux className="text-black dark:text-white" /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="w-full min-h-screen py-20 bg-slate-100 dark:bg-[#060a13] transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-8 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Skills</p>
          <p className="py-6 text-slate-600 dark:text-gray-400">These are the technologies I've worked with</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-2xl font-semibold mb-6 text-primary dark:text-accent border-b border-gray-200 dark:border-gray-700 pb-2">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer group">
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-gray-300 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
