import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import TrainerCard from '../components/TrainerCard';

// Sample trainers data
const trainers = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Mike Johnson",
    specialty: "HIIT & Functional Training",
    bio: "Former professional athlete with 10+ years of coaching experience. Specializes in high-intensity training and athletic performance.",
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/5327548/pexels-photo-5327548.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Sarah Williams",
    specialty: "Yoga & Meditation",
    bio: "Certified yoga instructor with 15 years of practice. Focuses on mindfulness, flexibility, and stress reduction techniques.",
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/6456300/pexels-photo-6456300.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Chris Evans",
    specialty: "Strength & Conditioning",
    bio: "Powerlifting champion and certified strength coach. Helps clients build muscle, increase strength, and improve overall fitness.",
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/8969912/pexels-photo-8969912.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Jessica Adams",
    specialty: "Cardio & Spin",
    bio: "Competitive cyclist and certified spin instructor. Known for her high-energy classes and motivational coaching style.",
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/8952711/pexels-photo-8952711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Emma Parker",
    specialty: "Pilates & Core Training",
    bio: "Former ballet dancer with extensive knowledge of anatomy and movement. Specializes in core strength and posture correction.",
  },
  {
    id: 6,
    image: "https://images.pexels.com/photos/4398894/pexels-photo-4398894.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "John Michaels",
    specialty: "Powerlifting & Bodybuilding",
    bio: "Professional bodybuilder with multiple competition wins. Expert in hypertrophy training and nutrition planning.",
  },
  {
    id: 7,
    image: "https://images.pexels.com/photos/6550839/pexels-photo-6550839.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Maria Rodriguez",
    specialty: "Zumba & Dance Fitness",
    bio: "Professional dancer with a background in Latin dance. Creates fun, energetic workouts that feel more like a party than exercise.",
  },
  {
    id: 8,
    image: "https://images.pexels.com/photos/6456210/pexels-photo-6456210.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "David Chen",
    specialty: "Mindfulness & Recovery",
    bio: "Meditation instructor and physical therapist. Focuses on mental wellbeing, proper recovery, and injury prevention.",
  },
  {
    id: 9,
    image: "https://images.pexels.com/photos/8960428/pexels-photo-8960428.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    name: "Alex Johnson",
    specialty: "Olympic Weightlifting",
    bio: "Former Olympic athlete with extensive coaching experience. Teaches proper technique for Olympic lifts and explosive movements.",
  }
];

const TrainersPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="Meet Our Expert Trainers"
        subtitle="Our certified professionals are dedicated to helping you achieve your fitness goals."
        buttonText="Join Now"
        buttonLink="/membership"
      />

      {/* Trainers Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Our Fitness Professionals"
            subtitle="Experienced, certified, and passionate about helping you succeed."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {trainers.map((trainer, index) => (
              <TrainerCard 
                key={trainer.id}
                image={trainer.image}
                name={trainer.name}
                specialty={trainer.specialty}
                bio={trainer.bio}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle 
                title="Professional Certifications"
                subtitle="Our trainers hold certifications from the industry's most respected organizations."
              />
              
              <div className="space-y-4 mt-8">
                <div className="flex items-center p-4 bg-dark-400 rounded-lg">
                  <img 
                    src="https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="NASM" 
                    className="w-16 h-16 object-cover rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">National Academy of Sports Medicine (NASM)</h3>
                    <p className="text-gray-400 text-sm">Industry-leading certification for personal trainers</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-dark-400 rounded-lg">
                  <img 
                    src="https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="ACE" 
                    className="w-16 h-16 object-cover rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">American Council on Exercise (ACE)</h3>
                    <p className="text-gray-400 text-sm">Comprehensive fitness certification program</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-dark-400 rounded-lg">
                  <img 
                    src="https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="ISSA" 
                    className="w-16 h-16 object-cover rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">International Sports Sciences Association (ISSA)</h3>
                    <p className="text-gray-400 text-sm">Specialization in sports performance and nutrition</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-dark-400 rounded-lg">
                  <img 
                    src="https://images.pexels.com/photos/6551133/pexels-photo-6551133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Yoga Alliance" 
                    className="w-16 h-16 object-cover rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">Yoga Alliance</h3>
                    <p className="text-gray-400 text-sm">Gold standard for yoga instruction certification</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-dark-400 p-8 rounded-lg"
            >
              <h3 className="text-2xl font-bold mb-6">Our Training Philosophy</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-hulk-400">Personalized Approach</h4>
                  <p className="text-gray-300">
                    We believe that every individual is unique, with specific needs, goals, and challenges. Our trainers take the time to understand your personal fitness journey and create customized programs that work for you.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-hulk-400">Evidence-Based Methods</h4>
                  <p className="text-gray-300">
                    Our training methods are grounded in science and research, not fads or trends. We continuously educate ourselves on the latest developments in exercise science to provide the most effective training possible.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-hulk-400">Holistic Wellness</h4>
                  <p className="text-gray-300">
                    We understand that fitness extends beyond the gym. Our trainers consider all aspects of wellness, including nutrition, recovery, stress management, and sleep quality to help you achieve sustainable results.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-hulk-400">Continuous Support</h4>
                  <p className="text-gray-300">
                    We're committed to your success for the long term. Our trainers provide ongoing support, accountability, and motivation to help you overcome obstacles and stay consistent with your fitness routine.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Become a Trainer Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              className="text-3xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Join Our <span className="text-hulk-400">Team</span>
            </motion.h2>
            
            <motion.p 
              className="text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Are you a certified fitness professional passionate about helping others achieve their goals? We're always looking for talented trainers to join the Hulk Fitness team.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a href="/contact" className="btn btn-primary">
                Apply Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainersPage;