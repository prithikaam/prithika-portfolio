import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="w-full py-20 bg-slate-100 dark:bg-[#060a13] transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-12 text-center"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">Experience</p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-secondary opacity-30 rounded-full"></div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col md:flex-row items-center justify-between mb-10 w-full"
          >
            {/* Timeline Dot */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-darkNavy z-10"></div>
            
            <div className="w-full md:w-[45%] glass-card p-6 rounded-2xl md:ml-auto group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors">Software Intern</h3>
              </div>
              <h4 className="text-lg font-semibold text-primary dark:text-accent mb-4">SNS Square</h4>
              
              <ul className="list-disc list-inside text-slate-600 dark:text-gray-300 space-y-2 text-sm">
                <li>Built and deployed applications using AWS</li>
                <li>Worked with Jenkins CI/CD pipelines</li>
                <li>Used Docker containerization</li>
                <li>Worked in Linux environments</li>
                <li>Developed features using MongoDB</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
