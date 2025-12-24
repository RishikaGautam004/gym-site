import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  centered?: boolean;
}

const SectionTitle = ({ 
  title, 
  subtitle, 
  centered = false 
}: SectionTitleProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.h2 
        className="text-3xl md:text-4xl font-bold mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {title.split(' ').map((word, index) => (
          <span key={index} className={index % 3 === 1 ? 'text-hulk-400' : ''}>
            {word}{' '}
          </span>
        ))}
      </motion.h2>
      
      <motion.p 
        className="text-gray-400 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {subtitle}
      </motion.p>
    </div>
  );
};

export default SectionTitle;