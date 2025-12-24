import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
  delay?: number;
}

const PricingCard = ({
  title,
  price,
  period,
  features,
  isPopular = false,
  delay = 0
}: PricingCardProps) => {
  return (
    <motion.div 
      className={`rounded-lg ${isPopular ? 'bg-hulk-900/60 border border-hulk-700' : 'bg-dark-300'}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {isPopular && (
        <div className="bg-hulk-600 text-center py-1 text-white text-sm font-medium rounded-t-lg">
          MOST POPULAR
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <div className="mb-6">
          <span className="text-3xl font-bold">{price}</span>
          <span className="text-gray-400">/{period}</span>
        </div>
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
              <span className="text-gray-300 ml-2">{feature}</span>
            </li>
          ))}
        </ul>
        <Link 
          to="/contact" 
          className={`block text-center py-3 rounded-md transition-colors ${
            isPopular 
              ? 'bg-hulk-600 hover:bg-hulk-700 text-white' 
              : 'bg-dark-200 hover:bg-dark-100 text-white'
          }`}
        >
          Choose Plan
        </Link>
      </div>
    </motion.div>
  );
};

export default PricingCard;