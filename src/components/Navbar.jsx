import { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const toggleNav = () => setNav(!nav);

  const links = [
    { id: 1, link: 'about', label: 'About' },
    { id: 2, link: 'skills', label: 'Skills' },
    { id: 3, link: 'projects', label: 'Projects' },
    { id: 4, link: 'experience', label: 'Experience' },
    { id: 5, link: 'education', label: 'Education' },
    { id: 6, link: 'certifications', label: 'Certifications' },
    { id: 7, link: 'achievements', label: 'Achievements' },
    { id: 8, link: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm px-8 py-4 md:px-10 lg:px-12">
      <div className="max-w-7xl mx-auto border border-border rounded-3xl bg-surface/90">
        <div className="flex justify-between items-center h-16 px-5 md:px-7 lg:px-7">
          <Link to="about" smooth duration={500} className="cursor-pointer flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-background font-bold text-xl">
              P
            </div>
            <h1 className="text-xl font-bold text-text tracking-tight">
              Prithika M
            </h1>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {links.map(({ id, link, label }) => (
                <li key={id}>
                  <Link 
                    to={link} 
                    smooth 
                    duration={500} 
                    spy={true} 
                    activeClass="text-accent"
                    className="cursor-pointer text-sm font-medium text-text2 hover:text-text transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleNav} 
              className="p-2 text-text hover:text-accent transition-colors"
              aria-label="Toggle menu"
            >
              {nav ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {nav && (
        <div className="md:hidden max-w-7xl mx-auto border-x border-b border-border rounded-b-3xl bg-surface/95">
          <ul className="flex flex-col items-center py-4">
            {links.map(({ id, link, label }) => (
              <li key={id} className="py-3">
                <Link 
                  onClick={() => setNav(false)} 
                  to={link} 
                  smooth 
                  duration={500}
                  className="cursor-pointer text-base font-medium text-text2 hover:text-text transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
