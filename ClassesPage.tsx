import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ClassCard from '../components/ClassCard';

// Sample class data
const allClasses = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/136404/pexels-photo-136404.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "High Intensity Interval Training",
    description: "Burn maximum calories in minimum time with our HIIT class. Perfect for those looking to lose weight fast.",
    duration: "45 minutes",
    intensity: "High" as const,
    trainer: "Mike Johnson",
    category: "Cardio"
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/866023/pexels-photo-866023.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Power Yoga",
    description: "Build strength, improve flexibility and find your inner zen with our power yoga sessions.",
    duration: "60 minutes",
    intensity: "Medium" as const,
    trainer: "Sarah Williams",
    category: "Mind & Body"
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Strength & Conditioning",
    description: "Build muscle, improve endurance, and boost your overall fitness with our comprehensive S&C program.",
    duration: "75 minutes",
    intensity: "High" as const,
    trainer: "Chris Evans",
    category: "Strength"
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/703016/pexels-photo-703016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Spin Class",
    description: "High-energy indoor cycling workouts that will boost your cardiovascular fitness and burn calories.",
    duration: "45 minutes",
    intensity: "High" as const,
    trainer: "Jessica Adams",
    category: "Cardio"
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/4662356/pexels-photo-4662356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Pilates",
    description: "Improve core strength, posture, and flexibility with controlled movements and precise breathing patterns.",
    duration: "60 minutes",
    intensity: "Low" as const,
    trainer: "Emma Parker",
    category: "Mind & Body"
  },
  {
    id: 6,
    image: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Powerlifting",
    description: "Master the techniques of squat, bench press, and deadlift under the guidance of our experienced coaches.",
    duration: "90 minutes",
    intensity: "High" as const,
    trainer: "John Michaels",
    category: "Strength"
  },
  {
    id: 7,
    image: "https://images.pexels.com/photos/136405/pexels-photo-136405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Zumba",
    description: "Dance your way to fitness with this fun, high-energy workout that combines Latin rhythms with easy-to-follow moves.",
    duration: "60 minutes",
    intensity: "Medium" as const,
    trainer: "Maria Rodriguez",
    category: "Cardio"
  },
  {
    id: 8,
    image: "https://images.pexels.com/photos/4944978/pexels-photo-4944978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Meditation",
    description: "Reduce stress, improve focus, and enhance your mental wellbeing with guided meditation sessions.",
    duration: "30 minutes",
    intensity: "Low" as const,
    trainer: "David Chen",
    category: "Mind & Body"
  },
  {
    id: 9,
    image: "https://images.pexels.com/photos/8432061/pexels-photo-8432061.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    title: "Olympic Weightlifting",
    description: "Learn the technical lifts of snatch and clean & jerk from our experienced Olympic lifting coaches.",
    duration: "75 minutes",
    intensity: "High" as const,
    trainer: "Alex Johnson",
    category: "Strength"
  }
];

const ClassesPage = () => {
  const [filter, setFilter] = useState('All');
  const [intensityFilter, setIntensityFilter] = useState('All');
  
  const filteredClasses = allClasses.filter(cls => {
    if (filter !== 'All' && cls.category !== filter) return false;
    if (intensityFilter !== 'All' && cls.intensity !== intensityFilter) return false;
    return true;
  });
  
  const categories = ['All', 'Cardio', 'Strength', 'Mind & Body'];
  const intensities = ['All', 'Low', 'Medium', 'High'];
  
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="Our Fitness Classes"
        subtitle="Explore our diverse range of classes designed to help you achieve your fitness goals."
        buttonText="Join Now"
        buttonLink="/membership"
        backgroundClass="bg-classes-pattern"
      />

      {/* Classes Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Find Your Perfect Class"
            subtitle="From high-intensity workouts to mindful movement, we have something for everyone."
          />
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between mb-12 space-y-4 md:space-y-0">
            <div className="flex space-x-2 items-center">
              <span className="text-gray-400">Category:</span>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`px-4 py-2 rounded-full text-sm ${
                      filter === category 
                        ? 'bg-hulk-600 text-white' 
                        : 'bg-dark-300 text-gray-300 hover:bg-dark-200'
                    } transition-colors`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-2 items-center">
              <span className="text-gray-400">Intensity:</span>
              <div className="flex flex-wrap gap-2">
                {intensities.map(intensity => (
                  <button
                    key={intensity}
                    onClick={() => setIntensityFilter(intensity)}
                    className={`px-4 py-2 rounded-full text-sm ${
                      intensityFilter === intensity 
                        ? 'bg-hulk-600 text-white' 
                        : 'bg-dark-300 text-gray-300 hover:bg-dark-200'
                    } transition-colors`}
                  >
                    {intensity}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Classes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClasses.map((cls, index) => (
              <ClassCard 
                key={cls.id}
                image={cls.image}
                title={cls.title}
                description={cls.description}
                duration={cls.duration}
                intensity={cls.intensity}
                trainer={cls.trainer}
                delay={index * 0.1}
              />
            ))}
          </div>
          
          {filteredClasses.length === 0 && (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-gray-400 text-lg">No classes match your current filters. Please try different criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Class Schedule Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Weekly Class Schedule"
            subtitle="Plan your workout routine with our comprehensive class schedule."
            centered
          />
          
          <div className="overflow-x-auto mt-12">
            <table className="min-w-full bg-dark-400 rounded-lg overflow-hidden">
              <thead>
                <tr>
                  <th className="py-3 px-4 text-left bg-dark-200">Time</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Monday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Tuesday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Wednesday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Thursday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Friday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Saturday</th>
                  <th className="py-3 px-4 text-left bg-dark-200">Sunday</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-4 font-medium">6:00 AM</td>
                  <td className="py-3 px-4">HIIT<br /><span className="text-sm text-gray-400">Mike J.</span></td>
                  <td className="py-3 px-4">Spin Class<br /><span className="text-sm text-gray-400">Jessica A.</span></td>
                  <td className="py-3 px-4">HIIT<br /><span className="text-sm text-gray-400">Mike J.</span></td>
                  <td className="py-3 px-4">Spin Class<br /><span className="text-sm text-gray-400">Jessica A.</span></td>
                  <td className="py-3 px-4">HIIT<br /><span className="text-sm text-gray-400">Mike J.</span></td>
                  <td className="py-3 px-4">Yoga<br /><span className="text-sm text-gray-400">Sarah W.</span></td>
                  <td className="py-3 px-4">-</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-4 font-medium">9:00 AM</td>
                  <td className="py-3 px-4">Yoga<br /><span className="text-sm text-gray-400">Sarah W.</span></td>
                  <td className="py-3 px-4">Pilates<br /><span className="text-sm text-gray-400">Emma P.</span></td>
                  <td className="py-3 px-4">Yoga<br /><span className="text-sm text-gray-400">Sarah W.</span></td>
                  <td className="py-3 px-4">Pilates<br /><span className="text-sm text-gray-400">Emma P.</span></td>
                  <td className="py-3 px-4">Yoga<br /><span className="text-sm text-gray-400">Sarah W.</span></td>
                  <td className="py-3 px-4">Zumba<br /><span className="text-sm text-gray-400">Maria R.</span></td>
                  <td className="py-3 px-4">Yoga<br /><span className="text-sm text-gray-400">Sarah W.</span></td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-4 font-medium">12:00 PM</td>
                  <td className="py-3 px-4">Strength<br /><span className="text-sm text-gray-400">Chris E.</span></td>
                  <td className="py-3 px-4">Zumba<br /><span className="text-sm text-gray-400">Maria R.</span></td>
                  <td className="py-3 px-4">Strength<br /><span className="text-sm text-gray-400">Chris E.</span></td>
                  <td className="py-3 px-4">Zumba<br /><span className="text-sm text-gray-400">Maria R.</span></td>
                  <td className="py-3 px-4">Strength<br /><span className="text-sm text-gray-400">Chris E.</span></td>
                  <td className="py-3 px-4">-</td>
                  <td className="py-3 px-4">-</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-4 font-medium">5:30 PM</td>
                  <td className="py-3 px-4">Spin Class<br /><span className="text-sm text-gray-400">Jessica A.</span></td>
                  <td className="py-3 px-4">HIIT<br /><span className="text-sm text-gray-400">Mike J.</span></td>
                  <td className="py-3 px-4">Spin Class<br /><span className="text-sm text-gray-400">Jessica A.</span></td>
                  <td className="py-3 px-4">HIIT<br /><span className="text-sm text-gray-400">Mike J.</span></td>
                  <td className="py-3 px-4">Spin Class<br /><span className="text-sm text-gray-400">Jessica A.</span></td>
                  <td className="py-3 px-4">-</td>
                  <td className="py-3 px-4">-</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">7:00 PM</td>
                  <td className="py-3 px-4">Olympic Lifting<br /><span className="text-sm text-gray-400">Alex J.</span></td>
                  <td className="py-3 px-4">Meditation<br /><span className="text-sm text-gray-400">David C.</span></td>
                  <td className="py-3 px-4">Olympic Lifting<br /><span className="text-sm text-gray-400">Alex J.</span></td>
                  <td className="py-3 px-4">Meditation<br /><span className="text-sm text-gray-400">David C.</span></td>
                  <td className="py-3 px-4">-</td>
                  <td className="py-3 px-4">-</td>
                  <td className="py-3 px-4">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our classes."
            centered
          />
          
          <div className="max-w-3xl mx-auto mt-12 space-y-6">
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-semibold mb-3">Do I need to book classes in advance?</h3>
              <p className="text-gray-400">Yes, we recommend booking classes at least 24 hours in advance through our mobile app or website. Popular classes fill up quickly!</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-3">What should I bring to class?</h3>
              <p className="text-gray-400">Comfortable workout clothes, a water bottle, and a towel. For yoga and pilates, we recommend bringing your own mat, though we do have mats available for use.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-3">Are classes included in the membership?</h3>
              <p className="text-gray-400">Basic memberships include access to a limited number of classes per month, while premium memberships offer unlimited class access. Check our membership page for details.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-3">What if I'm new to fitness classes?</h3>
              <p className="text-gray-400">We welcome beginners! Our instructors provide modifications for all fitness levels. We also offer introductory classes specifically designed for newcomers.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClassesPage;