import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center items-center px-6 md:px-8 lg:px-12 pt-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-accent mb-6 tracking-tight">
          Prithika M
        </h1>
        
        <h2 className="text-lg md:text-xl lg:text-2xl font-medium text-text2 mb-8">
          Full Stack Developer
          <span className="text-accent"> · </span>
          Cloud & DevOps Enthusiast
          <span className="text-accent"> · </span>
          AI Solution Builder
        </h2>

        <p className="text-lg md:text-xl text-text2 max-w-3xl mx-auto leading-relaxed mb-12">
          Building practical web applications, exploring cloud technologies, and developing AI-powered solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link to="projects" smooth duration={500} className="btn-primary cursor-pointer">
            View Projects
          </Link>
          
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-secondary flex items-center gap-2"
          >
            <FaDownload size={16} /> Download Resume
          </a>
        </div>

        <div className="flex gap-8 text-2xl text-text2">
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
            href="https://www.linkedin.com/in/prithika-mariappan" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-text transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=prithikaam@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-text transition-colors"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
