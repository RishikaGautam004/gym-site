import { motion } from 'framer-motion';

interface ClassCardProps {
  image: string;
  title: string;
  description: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
  trainer: string;
  delay?: number;
}

const ClassCard = ({
  image,
  title,
  description,
  duration,
  intensity,
  trainer,
  delay = 0
}: ClassCardProps) => {
  const getIntensityColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-green-500/20 text-green-400';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'High':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <motion.div 
      className="group overflow-hidden rounded-lg bg-dark-300 hover:shadow-lg hover:shadow-hulk-900/10 transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="relative overflow-hidden h-64">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-300 to-transparent"></div>
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${getIntensityColor(intensity)}`}>
          {intensity} Intensity
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-hulk-400 transition-colors">{title}</h3>
        <p className="text-gray-400 mb-4 text-sm">{description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">{duration}</span>
          <span className="text-hulk-400">Trainer: {trainer}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ClassCard;