import { FaBriefcase } from 'react-icons/fa';

const experiences = [
  {
    id: 1,
    title: "Cloud & DevOps Intern",
    company: "SNS Square",
    period: "February 2026 – April 2026",
    responsibilities: [
      "Deployed applications using AWS cloud services",
      "Automated deployment workflows using Jenkins CI/CD pipelines",
      "Containerized applications using Docker",
      "Worked with Linux environments and MongoDB"
    ]
  },
  {
    id: 2,
    title: "Full Stack Development Intern",
    company: "Creative Hive",
    period: "May 2026 – June 2026",
    responsibilities: [
      "Developed and maintained full-stack web applications using the MERN stack",
      "Implemented responsive user interfaces",
      "Integrated backend APIs",
      "Gained hands-on experience in end-to-end web application development and deployment"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <h2 className="section-title">Internship Experience</h2>
        <p className="section-subtitle">Where I've built things</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {experiences.map((exp) => (
          <div key={exp.id} className="card p-6 md:p-8 card-hover">
            <div className="flex items-start gap-4 md:gap-5">
              <div className="w-14 h-14 shrink-0 rounded-2xl border border-accent/30 bg-accent/5 text-accent flex items-center justify-center">
                <FaBriefcase size={25} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text mb-1">{exp.title}</h3>
                    <h4 className="text-lg font-medium text-accent mb-2">{exp.company}</h4>
                  </div>
                  <span className="text-sm text-text3 md:text-right">{exp.period}</span>
                </div>

                <ul className="space-y-2 text-text2 text-sm">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
