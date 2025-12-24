import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Dumbbell, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark-300/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center space-x-2">
          <Dumbbell className="w-8 h-8 text-hulk-500" />
          <span className="text-xl font-bold tracking-tight text-white font-display">
            HULK <span className="text-hulk-500">FITNESS</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-8">
            <li><NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink></li>
            <li><NavLink to="/classes" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Classes</NavLink></li>
            <li><NavLink to="/trainers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Trainers</NavLink></li>
            <li><NavLink to="/membership" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Membership</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink></li>
          </ul>
        </nav>

        {/* Join Now Button (desktop) */}
        <Link to="/membership" className="hidden md:block btn btn-primary">
          Join Now
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden fixed inset-0 bg-dark-400 z-40 transition-transform duration-300 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container flex flex-col items-center justify-center h-full">
          <ul className="flex flex-col items-center space-y-6 text-lg">
            <li><NavLink to="/" onClick={() => setIsOpen(false)} className="text-xl">Home</NavLink></li>
            <li><NavLink to="/about" onClick={() => setIsOpen(false)} className="text-xl">About</NavLink></li>
            <li><NavLink to="/classes" onClick={() => setIsOpen(false)} className="text-xl">Classes</NavLink></li>
            <li><NavLink to="/trainers" onClick={() => setIsOpen(false)} className="text-xl">Trainers</NavLink></li>
            <li><NavLink to="/membership" onClick={() => setIsOpen(false)} className="text-xl">Membership</NavLink></li>
            <li><NavLink to="/contact" onClick={() => setIsOpen(false)} className="text-xl">Contact</NavLink></li>
            <li className="pt-4">
              <Link to="/membership" onClick={() => setIsOpen(false)} className="btn btn-primary">
                Join Now
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;