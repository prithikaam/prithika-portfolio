import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="w-full h-screen flex flex-col justify-center items-center relative px-4 md:px-20">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center justify-center h-full text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary dark:text-accent tracking-widest text-sm md:text-base font-semibold uppercase mb-4">
            Welcome to my portfolio
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 dark:text-white mb-6">
            Hi, I'm <span className="text-gradient">Prithika M</span>
          </h1>
          
          <h2 className="text-2xl md:text-4xl font-bold text-slate-600 dark:text-gray-300 mb-6 h-[40px] md:h-[50px]">
            I am a{' '}
            <span className="text-secondary dark:text-accent">
              <Typewriter
                words={['Full Stack Developer', 'MERN Stack Developer', 'AI Agent Developer', 'React Developer', 'Future Software Engineer']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>

          <p className="py-4 text-slate-600 dark:text-gray-400 max-w-[700px] mx-auto text-lg md:text-xl leading-relaxed">
            “Aspiring Full Stack Developer skilled in MERN Stack and AI Agent Development. Passionate about building scalable web applications, AI-powered solutions, and solving real-world problems.”
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a href="https://drive.google.com/file/d/1hHsymaIAXcCRTA_6IH4kRDAENjJNQsSB/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="px-6 py-3 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 transition-all duration-300">
            <FaDownload /> Download Resume
          </a>
          
          <Link to="contact" smooth duration={500} className="px-6 py-3 cursor-pointer flex items-center gap-2 rounded-full border-2 border-primary text-primary dark:text-white font-semibold hover:bg-primary hover:text-white transition-all duration-300">
            Contact Me
          </Link>
        </motion.div>

        <motion.div 
          className="flex gap-6 mt-10 text-3xl text-slate-700 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a href="https://github.com/prithikaam" target="_blank" rel="noreferrer" className="hover:text-primary dark:hover:text-primary hover:-translate-y-1 transition-all duration-300">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/prithika-mariappan" target="_blank" rel="noreferrer" className="hover:text-secondary dark:hover:text-secondary hover:-translate-y-1 transition-all duration-300">
            <FaLinkedin />
          </a>
          <a href="mailto:prithikaam@gmail.com" className="hover:text-accent dark:hover:text-accent hover:-translate-y-1 transition-all duration-300">
            <FaEnvelope />
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <Link to="about" smooth duration={500} className="cursor-pointer text-slate-400 hover:text-primary transition-colors">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-slate-400 dark:border-slate-500 flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-primary dark:bg-accent mb-1"
            />
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
