import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full py-12 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <p className="text-xl font-bold text-text mb-2 tracking-tight">
            Prithika M
          </p>
          <p className="text-sm text-text3 mb-4">
            Full Stack Developer · Cloud & DevOps Enthusiast · AI Enthusiast
          </p>
          <p className="text-sm text-text3">
            © {new Date().getFullYear()} Prithika M. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6 text-xl text-text2">
          <a 
            href="https://github.com/prithikaam" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-text transition-colors"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a 
            href="https://linkedin.com/in/prithika-mariappan" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-text transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://leetcode.com/u/prithikamariappan/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
            aria-label="LeetCode"
          >
            <FaCode />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
