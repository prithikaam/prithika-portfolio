import { Link } from 'react-scroll';
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full py-8 bg-slate-100 dark:bg-[#060a13] transition-colors duration-300 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-screen-xl mx-auto px-4 md:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <p className="text-2xl font-bold text-gradient mb-2 tracking-wider">Prithika<span className="text-slate-900 dark:text-white">.M</span></p>
          <p className="text-slate-600 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} Prithika M. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6 text-2xl text-slate-600 dark:text-gray-400">
          <a href="https://github.com/prithikaam" target="_blank" rel="noreferrer" className="hover:text-primary dark:hover:text-primary transition-colors">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/prithika-mariappan" target="_blank" rel="noreferrer" className="hover:text-secondary dark:hover:text-secondary transition-colors">
            <FaLinkedin />
          </a>
          <a href="mailto:prithikaam@gmail.com" className="hover:text-accent dark:hover:text-accent transition-colors">
            <FaEnvelope />
          </a>
        </div>

        <Link 
          to="home" 
          smooth 
          duration={500} 
          className="w-12 h-12 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white flex items-center justify-center cursor-pointer transition-all hover:-translate-y-2 shadow-lg"
        >
          <FaArrowUp />
        </Link>
        
      </div>
    </footer>
  );
};

export default Footer;
