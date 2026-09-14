import { FaCode, FaDesktop, FaServer, FaDatabase, FaCloud, FaRobot } from "react-icons/fa";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: FaCode,
    skills: ["Python", "JavaScript", "C++"]
  },
  {
    title: "Frontend",
    icon: FaDesktop,
    skills: ["HTML5", "CSS3", "React.js", "Bootstrap"]
  },
  {
    title: "Backend",
    icon: FaServer,
    skills: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    title: "Database",
    icon: FaDatabase,
    skills: ["MongoDB", "SQL"]
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    skills: ["AWS", "Docker", "Jenkins", "Linux", "Git", "GitHub"]
  },
  {
    title: "AI & Automation",
    icon: FaRobot,
    skills: ["Prompt Engineering", "LangChain", "n8n", "AI Agents", "API Integration", "RAG"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies and tools I work with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className="card p-6 card-hover">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-text mb-4 border-b border-border pb-3">
              <category.icon className="text-accent" aria-hidden="true" />
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="px-3 py-1.5 text-sm text-text2 bg-surface2 border border-border rounded">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
