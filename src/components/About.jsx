import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="w-full min-h-screen py-20 flex items-center bg-slate-50 dark:bg-darkNavy transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-8 text-center md:text-left"
        >
          <p className="text-4xl font-bold inline border-b-4 border-primary text-slate-800 dark:text-white">About Me</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mt-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center relative"
          >
            {/* Image Container with glass effect */}
            <div className="w-64 h-64 md:w-80 md:h-80 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-300 opacity-70"></div>
              <div className="absolute inset-0 glass-card rounded-2xl overflow-hidden flex items-center justify-center">
                <img src="/about-me.jpg" alt="Prithika M" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-slate-600 dark:text-gray-300 flex flex-col gap-4"
          >
            <p>
              Hello! I am <span className="font-bold text-primary dark:text-accent">Prithika M</span>, currently pursuing my BSc in IT. 
              I am deeply passionate about web development and artificial intelligence, constantly exploring the intersection of these fields to build modern, scalable web applications and intelligent AI agents.
            </p>
            <p>
              I pride myself on being a continuous learner. My journey involves not just mastering the MERN stack, but also actively gaining exposure to Cloud and DevOps technologies like AWS, Docker, and Jenkins to ensure the robust deployment of applications.
            </p>
            <p>
              With a strong problem-solving mindset, I approach challenges with logical thinking and creativity. Whether it's designing a seamless user interface, architecting a backend API, or developing context-aware AI chatbots using LangChain and Python, I am driven by the desire to craft impactful digital solutions.
            </p>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-700 pt-6 text-base">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">Email:</span>
                <a href="mailto:prithikaam@gmail.com" className="text-primary dark:text-accent hover:underline">prithikaam@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">Phone:</span>
                <a href="tel:9791925736" className="text-primary dark:text-accent hover:underline">+91 97919 25736</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">GitHub:</span>
                <a href="https://github.com/prithikaam" target="_blank" rel="noopener noreferrer" className="text-primary dark:text-accent hover:underline">github.com/prithikaam</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">LinkedIn:</span>
                <a href="https://www.linkedin.com/in/prithika-mariappan" target="_blank" rel="noopener noreferrer" className="text-primary dark:text-accent hover:underline">linkedin.com/in/prithika-mariappan</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
