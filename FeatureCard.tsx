import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

const FeatureCard = ({ 
  icon: Icon, 
  title, 
  description, 
  delay = 0 
}: FeatureCardProps) => {
  return (
    <motion.div 
      className="bg-dark-300 p-6 rounded-lg hover:bg-dark-200 transition-all duration-300 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="p-3 bg-dark-200 rounded-lg inline-block mb-4 group-hover:bg-hulk-500/20 transition-all duration-300">
        <Icon className="w-6 h-6 text-hulk-500" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;