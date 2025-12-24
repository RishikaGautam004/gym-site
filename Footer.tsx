import { Link } from 'react-router-dom';
import { Dumbbell, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-300 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and About */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Dumbbell className="w-6 h-6 text-hulk-500" />
              <span className="text-lg font-bold tracking-tight text-white font-display">
                HULK <span className="text-hulk-500">FITNESS</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-4">
              Unleash your potential with Hulk Fitness Gym. We provide the best equipment, trainers, and environment to help you achieve your fitness goals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-hulk-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-hulk-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-hulk-500 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-hulk-500 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-hulk-500 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/classes" className="hover:text-hulk-500 transition-colors">Classes</Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-hulk-500 transition-colors">Trainers</Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-hulk-500 transition-colors">Membership</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-hulk-500 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Operating Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Friday:</span>
                <span>5:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span>6:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span>7:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between pt-2 text-hulk-500">
                <span>24/7 Access:</span>
                <span>Premium Members</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
                <span>123 Fitness Street, Muscle City, MC 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-hulk-500 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-hulk-500 shrink-0" />
                <span>info@hulkfitnessgym.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Hulk Fitness Gym. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-hulk-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-hulk-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-hulk-500 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;