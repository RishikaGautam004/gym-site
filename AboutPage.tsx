import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import { CheckCircle, Award, Users, Clock } from 'lucide-react';

const AboutPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="About Hulk Fitness Gym"
        subtitle="Learn about our mission, values, and the story behind our success."
        buttonText="Join Now"
        buttonLink="/membership"
        backgroundClass="bg-about-pattern"
      />

      {/* Our Story Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle 
                title="Our Story"
                subtitle="How Hulk Fitness became the premier fitness destination."
              />
              
              <motion.p 
                className="text-gray-300 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Founded in 2010 by former professional athlete Mark Hulk, our gym began with a simple mission: to create a fitness environment where everyone—regardless of their fitness level—could thrive and achieve their personal best.
              </motion.p>
              
              <motion.p 
                className="text-gray-300 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                What started as a small, 2,000 square foot facility has grown into a 25,000 square foot fitness complex featuring state-of-the-art equipment, specialized training zones, and a team of certified fitness professionals dedicated to helping our members succeed.
              </motion.p>
              
              <motion.p 
                className="text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Today, Hulk Fitness Gym stands as a testament to our commitment to excellence, innovation, and community. We've helped thousands of members transform their lives, and we continue to evolve to meet the changing needs of our diverse membership base.
              </motion.p>
            </div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Hulk Fitness Gym" 
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute bottom-4 left-4 bg-dark-300/90 p-4 rounded-lg">
                <div className="text-hulk-400 font-bold text-xl">15+</div>
                <div className="text-white">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Our Mission & Values"
            subtitle="The principles that guide everything we do at Hulk Fitness Gym."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <motion.div 
              className="bg-dark-400 rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300 mb-6">
                To empower individuals to transform their lives through fitness, providing an inclusive environment, expert guidance, and cutting-edge facilities that inspire our members to achieve their full potential.
              </p>
              <Link to="/membership" className="text-hulk-400 hover:text-hulk-500 transition-colors inline-flex items-center">
                Join Our Community <span className="ml-2">→</span>
              </Link>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
                  <div className="ml-3">
                    <h4 className="font-semibold">Excellence</h4>
                    <p className="text-gray-400 text-sm">We strive for excellence in everything we do, from our facilities to our service.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
                  <div className="ml-3">
                    <h4 className="font-semibold">Integrity</h4>
                    <p className="text-gray-400 text-sm">We operate with honesty, transparency, and ethical business practices.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
                  <div className="ml-3">
                    <h4 className="font-semibold">Community</h4>
                    <p className="text-gray-400 text-sm">We foster a supportive community where members motivate and inspire each other.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-hulk-500 shrink-0 mt-0.5" />
                  <div className="ml-3">
                    <h4 className="font-semibold">Innovation</h4>
                    <p className="text-gray-400 text-sm">We continuously evolve, adopting the latest fitness methodologies and technologies.</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-5xl font-bold text-hulk-400 mb-2">5+</div>
              <div className="text-gray-300">Locations</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-5xl font-bold text-hulk-400 mb-2">10k+</div>
              <div className="text-gray-300">Happy Members</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-5xl font-bold text-hulk-400 mb-2">50+</div>
              <div className="text-gray-300">Expert Trainers</div>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-5xl font-bold text-hulk-400 mb-2">100+</div>
              <div className="text-gray-300">Weekly Classes</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Why Choose Hulk Fitness"
            subtitle="What makes us stand out from other fitness centers."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <motion.div 
              className="bg-dark-400 rounded-lg p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-hulk-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Equipment</h3>
              <p className="text-gray-400">
                We invest in the best fitness equipment available, ensuring our members have access to a diverse range of high-quality machines and tools.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 rounded-lg p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-hulk-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Trainers</h3>
              <p className="text-gray-400">
                Our certified personal trainers bring years of experience and specialized knowledge to help you achieve your specific fitness goals.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 rounded-lg p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex justify-center mb-4">
                <Clock className="w-12 h-12 text-hulk-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Access</h3>
              <p className="text-gray-400">
                With premium memberships, enjoy round-the-clock access to our facilities, allowing you to work out whenever fits your schedule.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero-pattern bg-fixed bg-cover bg-center">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              className="text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Ready to <span className="text-hulk-400 neon-text">Join</span> Our Community?
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Experience the Hulk Fitness difference and start your transformation today.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link to="/membership" className="btn btn-primary">
                Explore Memberships
              </Link>
              <Link to="/contact" className="btn btn-outline ml-4">
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;