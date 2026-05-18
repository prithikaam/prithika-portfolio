import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import useDarkMode from '../hooks/useDarkMode';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [colorTheme, setTheme] = useDarkMode();
  const [scrolled, setScrolled] = useState(false);

  const toggleNav = () => setNav(!nav);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'about' },
    { id: 3, link: 'skills' },
    { id: 4, link: 'projects' },
    { id: 5, link: 'experience' },
    { id: 6, link: 'education' },
    { id: 7, link: 'contact' },
  ];

  return (
    <nav className={`fixed w-full h-20 z-[100] transition-all duration-300 ${scrolled ? 'glass shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="flex justify-between items-center w-full h-full px-4 2xl:px-16">
        <Link to="home" smooth duration={500} className="cursor-pointer">
          <h1 className="text-3xl font-bold text-gradient tracking-wider">Prithika<span className="text-slate-900 dark:text-white">.M</span></h1>
        </Link>
        
        <div className="hidden md:flex items-center">
          <ul className="flex">
            {links.map(({ id, link }) => (
              <li key={id} className="nav-links px-4 cursor-pointer capitalize font-medium text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:scale-105 duration-200">
                <Link to={link} smooth duration={500} spy={true} activeClass="text-primary dark:text-primary font-bold border-b-2 border-primary">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          
          <div onClick={() => setTheme(colorTheme)} className="cursor-pointer ml-4 p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white hover:scale-110 transition-transform">
            {colorTheme === "light" ? <FaSun size={20} /> : <FaMoon size={20} />}
          </div>
        </div>

        {/* Mobile Nav Icon */}
        <div className="md:hidden flex items-center">
           <div onClick={() => setTheme(colorTheme)} className="cursor-pointer mr-4 p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white">
            {colorTheme === "light" ? <FaSun size={18} /> : <FaMoon size={18} />}
          </div>
          <div onClick={toggleNav} className="cursor-pointer pr-2 z-10 text-slate-700 dark:text-gray-300">
            {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={nav ? "md:hidden fixed left-0 top-0 w-full h-screen bg-slate-100/95 dark:bg-darkNavy/95 backdrop-blur-lg flex flex-col justify-center items-center ease-in duration-300" : "fixed left-[-100%] top-0 p-10 ease-in duration-300"}>
          <ul className="text-center">
            {links.map(({ id, link }) => (
              <li key={id} className="px-4 cursor-pointer capitalize py-6 text-4xl text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-primary">
                <Link onClick={() => setNav(false)} to={link} smooth duration={500}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
