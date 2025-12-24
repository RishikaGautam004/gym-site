import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import FeatureCard from '../components/FeatureCard';
import ClassCard from '../components/ClassCard';
import TestimonialCard from '../components/TestimonialCard';
import { Dumbbell, Clock, Users, Medal, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="Unleash Your Inner Strength"
        subtitle="Transform your body and mind at Hulk Fitness Gym. State-of-the-art equipment, expert trainers, and a motivating atmosphere to help you reach your fitness goals."
        buttonText="Get Started"
        buttonLink="/membership"
      />

      {/* Features Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Why Choose Hulk Fitness"
            subtitle="We provide an unmatched fitness experience with premium facilities and expert guidance."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Dumbbell}
              title="Premium Equipment"
              description="State-of-the-art fitness equipment for strength, cardio, and functional training."
              delay={0.1}
            />
            <FeatureCard 
              icon={Users}
              title="Expert Trainers"
              description="Certified personal trainers to guide and motivate you through your fitness journey."
              delay={0.2}
            />
            <FeatureCard 
              icon={Clock}
              title="Flexible Hours"
              description="Open 24/7 for premium members. Train on your schedule, not ours."
              delay={0.3}
            />
            <FeatureCard 
              icon={Medal}
              title="Results Guaranteed"
              description="Our proven methods ensure you'll see tangible results within the first month."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Classes Preview Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <SectionTitle 
              title="Our Popular Classes"
              subtitle="Join our group fitness classes led by expert instructors."
            />
            <Link to="/classes" className="flex items-center text-hulk-400 hover:text-hulk-500 transition-colors mt-4 md:mt-0">
              <span className="mr-2">View All Classes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ClassCard 
              image="https://images.pexels.com/photos/136404/pexels-photo-136404.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              title="High Intensity Interval Training"
              description="Burn maximum calories in minimum time with our HIIT class. Perfect for those looking to lose weight fast."
              duration="45 minutes"
              intensity="High"
              trainer="Mike Johnson"
              delay={0.1}
            />
            <ClassCard 
              image="https://images.pexels.com/photos/866023/pexels-photo-866023.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              title="Power Yoga"
              description="Build strength, improve flexibility and find your inner zen with our power yoga sessions."
              duration="60 minutes"
              intensity="Medium"
              trainer="Sarah Williams"
              delay={0.2}
            />
            <ClassCard 
              image="https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              title="Strength & Conditioning"
              description="Build muscle, improve endurance, and boost your overall fitness with our comprehensive S&C program."
              duration="75 minutes"
              intensity="High"
              trainer="Chris Evans"
              delay={0.3}
            />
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
              Ready to <span className="text-hulk-400 neon-text">Transform</span> Your Body?
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Join Hulk Fitness Gym today and start your journey toward a stronger, healthier you.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link to="/membership" className="btn btn-primary">
                Join Now
              </Link>
              <Link to="/classes" className="btn btn-outline ml-4">
                Explore Classes
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="What Our Members Say"
            subtitle="Don't just take our word for it – hear from our satisfied members."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard 
              image="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="David Miller"
              role="Member for 2 years"
              rating={5}
              text="Joining Hulk Fitness was the best decision I've ever made for my health. The trainers are knowledgeable and supportive, and the community is amazing. I've lost 30 pounds and gained so much confidence!"
              delay={0.1}
            />
            <TestimonialCard 
              image="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="Jessica Thompson"
              role="Member for 1 year"
              rating={5}
              text="The facilities are top-notch and the 24/7 access fits perfectly with my busy schedule. I've seen incredible results in just a few months. Highly recommend to anyone serious about fitness!"
              delay={0.2}
            />
            <TestimonialCard 
              image="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="Michael Chen"
              role="Member for 6 months"
              rating={4}
              text="As someone who was intimidated by gyms, Hulk Fitness made me feel welcome from day one. The trainers designed a program specifically for me, and I'm already seeing results I never thought possible."
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;