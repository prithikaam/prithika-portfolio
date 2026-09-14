const About = () => {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">A bit about my background and interests</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-80 md:h-80 relative">
            <div className="w-full h-full bg-surface2 border border-border rounded-lg overflow-hidden">
              <img 
                src="/about-me.jpg" 
                alt="Prithika M" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="text-lg text-text2 flex flex-col gap-6">
          <p>
            I am a B.Sc. Information Technology student with hands-on experience in Full Stack Development and Cloud & DevOps through internships and academic projects.
          </p>
          <p>
            I am skilled in the MERN stack, Python, AWS, Docker, Jenkins, and REST APIs, with a strong interest in Artificial Intelligence and modern web technologies.
          </p>
          <p>
            With a problem-solving mindset, I approach challenges with logical thinking and creativity. I am driven by the desire to craft practical digital solutions that solve real-world problems.
          </p>
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-border pt-6 text-base">
            <div className="flex items-center gap-2">
              <span className="font-medium text-text">Email:</span>
              <a href="mailto:prithikaam@gmail.com" className="text-accent hover:underline">prithikaam@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-text">Phone:</span>
              <a href="tel:9791925736" className="text-accent hover:underline">+91 97919 25736</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-text">Location:</span>
              <span className="text-text2">Coimbatore, India</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-text">GitHub:</span>
              <a href="https://github.com/prithika-mariappan" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">prithika-mariappan</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
