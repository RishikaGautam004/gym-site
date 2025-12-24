import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  backgroundClass?: string;
}

const Hero = ({ 
  title, 
  subtitle, 
  buttonText, 
  buttonLink,
  backgroundClass = 'bg-hero-pattern'
}: HeroProps) => {
  return (
    <section 
      className={`${backgroundClass} bg-cover bg-center bg-no-repeat min-h-screen flex items-center`}
    >
      <div className="container py-20">
        <div className="max-w-2xl">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {title.split(' ').map((word, index) => (
              <span key={index} className={index % 3 === 1 ? 'text-hulk-400 neon-text' : ''}>
                {word}{' '}
              </span>
            ))}
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to={buttonLink} className="btn btn-primary">
              {buttonText}
            </Link>
            <Link to="/contact" className="btn btn-outline ml-4">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;