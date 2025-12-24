import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter } from 'lucide-react';

interface TrainerCardProps {
  image: string;
  name: string;
  specialty: string;
  bio: string;
  delay?: number;
}

const TrainerCard = ({
  image,
  name,
  specialty,
  bio,
  delay = 0
}: TrainerCardProps) => {
  return (
    <motion.div 
      className="bg-dark-300 rounded-lg overflow-hidden group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="h-80 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-hulk-400 mb-3">{specialty}</p>
        <p className="text-gray-400 text-sm mb-4">{bio}</p>
        <div className="flex space-x-3">
          <a 
            href="#" 
            className="p-2 bg-dark-200 rounded-full text-gray-400 hover:text-hulk-400 hover:bg-dark-100 transition-colors"
            aria-label="Facebook profile"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            className="p-2 bg-dark-200 rounded-full text-gray-400 hover:text-hulk-400 hover:bg-dark-100 transition-colors"
            aria-label="Instagram profile"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            className="p-2 bg-dark-200 rounded-full text-gray-400 hover:text-hulk-400 hover:bg-dark-100 transition-colors"
            aria-label="Twitter profile"
          >
            <Twitter className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default TrainerCard;