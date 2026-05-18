import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  {
    id: 1,
    degree: "BSc Information Technology",
    status: "Pursuing",
    institution: "Dr. SNS Rajalakshmi College of Arts & Science",
    score: "CGPA: 9.2"
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC)",
    status: "Completed",
    institution: "Senaithalaivar Hr Sec School",
    score: "Percentage: 79%"
  }
];

const Education = () => {
  return (
    <section id="education" className="w-full py-20 bg-slate-50 dark:bg-darkNavy transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-12 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Education</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 rounded-2xl flex flex-col md:flex-row items-center md:items-start gap-6 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-accent shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <FaGraduationCap size={32} />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{edu.degree}</h3>
                <h4 className="text-lg font-semibold text-primary dark:text-accent mb-2">{edu.institution}</h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-4">
                  <span className="px-4 py-1 text-sm font-medium bg-secondary/10 text-secondary dark:text-blue-400 rounded-full inline-block">
                    {edu.status}
                  </span>
                  <span className="px-4 py-1 text-sm font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full inline-block">
                    {edu.score}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
