import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import { Check } from 'lucide-react';

const MembershipPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="Membership Plans"
        subtitle="Choose the perfect membership to start your fitness journey with Hulk Fitness Gym."
        buttonText="View Plans"
        buttonLink="#pricing"
      />

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Membership Options"
            subtitle="Flexible plans designed to fit your lifestyle and fitness goals."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <PricingCard 
              title="Basic"
              price="$49.99"
              period="month"
              features={[
                "Access to gym during standard hours",
                "Basic fitness assessment",
                "Access to cardio and strength equipment",
                "2 group classes per week",
                "Locker room access"
              ]}
              delay={0.1}
            />
            
            <PricingCard 
              title="Premium"
              price="$79.99"
              period="month"
              features={[
                "24/7 gym access",
                "Comprehensive fitness assessment",
                "Full access to all equipment",
                "Unlimited group classes",
                "1 personal training session/month",
                "Locker room access with towel service",
                "Guest passes (2 per month)"
              ]}
              isPopular
              delay={0.2}
            />
            
            <PricingCard 
              title="Elite"
              price="$119.99"
              period="month"
              features={[
                "24/7 gym access",
                "Advanced fitness assessment and tracking",
                "Full access to all equipment and facilities",
                "Unlimited group classes with priority booking",
                "4 personal training sessions/month",
                "Nutrition consultation",
                "Premium locker with private shower",
                "Unlimited guest passes"
              ]}
              delay={0.3}
            />
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-4">All plans include a one-time $50 initiation fee. Discounts available for annual payment.</p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/contact" className="btn btn-outline">
                Contact for Corporate Rates
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Plan Comparison"
            subtitle="See what's included in each membership plan."
            centered
          />
          
          <div className="overflow-x-auto mt-12">
            <table className="min-w-full bg-dark-400 rounded-lg overflow-hidden">
              <thead>
                <tr>
                  <th className="py-4 px-6 text-left bg-dark-200">Feature</th>
                  <th className="py-4 px-6 text-center bg-dark-200">Basic</th>
                  <th className="py-4 px-6 text-center bg-dark-200 border-x border-dark-100">Premium</th>
                  <th className="py-4 px-6 text-center bg-dark-200">Elite</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Monthly Price</td>
                  <td className="py-3 px-6 text-center">$49.99</td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">$79.99</td>
                  <td className="py-3 px-6 text-center">$119.99</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Access Hours</td>
                  <td className="py-3 px-6 text-center">5AM - 11PM</td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">24/7</td>
                  <td className="py-3 px-6 text-center">24/7</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Group Classes</td>
                  <td className="py-3 px-6 text-center">2 per week</td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">Unlimited</td>
                  <td className="py-3 px-6 text-center">Unlimited with priority</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Personal Training</td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-red-500">✕</span>
                  </td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">1 session/month</td>
                  <td className="py-3 px-6 text-center">4 sessions/month</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Fitness Assessment</td>
                  <td className="py-3 px-6 text-center">Basic</td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">Comprehensive</td>
                  <td className="py-3 px-6 text-center">Advanced with tracking</td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Nutrition Consultation</td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-red-500">✕</span>
                  </td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">
                    <span className="text-red-500">✕</span>
                  </td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-green-500">✓</span>
                  </td>
                </tr>
                <tr className="border-b border-dark-200">
                  <td className="py-3 px-6 font-medium">Guest Passes</td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-red-500">✕</span>
                  </td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">2 per month</td>
                  <td className="py-3 px-6 text-center">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-3 px-6 font-medium">Towel Service</td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-red-500">✕</span>
                  </td>
                  <td className="py-3 px-6 text-center border-x border-dark-100">
                    <span className="text-green-500">✓</span>
                  </td>
                  <td className="py-3 px-6 text-center">
                    <span className="text-green-500">✓</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Membership Benefits"
            subtitle="Enjoy these exclusive perks when you join Hulk Fitness Gym."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">State-of-the-Art Facilities</h3>
              <p className="text-gray-400">
                Enjoy access to our premium equipment, specialized training zones, and immaculate facilities designed to enhance your workout experience.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
              <p className="text-gray-400">
                Receive personalized advice from our certified trainers who will help you design an effective workout routine tailored to your goals.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Diverse Class Selection</h3>
              <p className="text-gray-400">
                Choose from over 50 weekly classes including HIIT, yoga, cycling, strength training, and more, all led by expert instructors.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Supportive Community</h3>
              <p className="text-gray-400">
                Join a community of like-minded individuals who will motivate and inspire you on your fitness journey.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">5</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Exclusive Member Events</h3>
              <p className="text-gray-400">
                Access special workshops, fitness challenges, and social events available only to Hulk Fitness Gym members.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="w-12 h-12 bg-hulk-500/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-hulk-500">6</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Progress Tracking</h3>
              <p className="text-gray-400">
                Monitor your fitness journey with our advanced tracking systems and regular assessments to celebrate your achievements.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Membership Success Stories"
            subtitle="Hear from members who have transformed their lives with Hulk Fitness Gym."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <TestimonialCard 
              image="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="David Miller"
              role="Premium Member for 2 years"
              rating={5}
              text="The Premium membership has been worth every penny. The unlimited classes and monthly PT session have accelerated my progress. I've lost 45 pounds and gained significant muscle mass in just 8 months!"
              delay={0.1}
            />
            
            <TestimonialCard 
              image="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="Jessica Thompson"
              role="Elite Member for 1 year"
              rating={5}
              text="The Elite membership transformed my approach to fitness. The nutrition consultation alone was worth the upgrade. I've never felt stronger or more confident. The trainers here are absolutely world-class!"
              delay={0.2}
            />
            
            <TestimonialCard 
              image="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              name="Michael Chen"
              role="Basic Member for 6 months"
              rating={4}
              text="Even the Basic membership offers tremendous value. The facilities are impeccable and the two weekly classes keep me motivated. I'm planning to upgrade to Premium soon to take advantage of the 24/7 access."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <SectionTitle 
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about joining Hulk Fitness Gym."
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
              <h3 className="text-xl font-semibold mb-3">Is there a contract or commitment period?</h3>
              <p className="text-gray-400">We offer both month-to-month and annual membership options. Annual memberships receive a 15% discount but require a 12-month commitment. Month-to-month memberships can be canceled with 30 days' notice.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-3">Can I freeze my membership temporarily?</h3>
              <p className="text-gray-400">Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel. A small administrative fee applies.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-3">Can I try before I join?</h3>
              <p className="text-gray-400">Absolutely! We offer a free 3-day pass for prospective members. This gives you access to the facilities and up to two group classes to experience what Hulk Fitness Gym has to offer.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-300 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-3">Can I upgrade or downgrade my membership?</h3>
              <p className="text-gray-400">Yes, you can change your membership tier at any time. Upgrades take effect immediately, while downgrades take effect at the start of the next billing cycle.</p>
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
              Ready to <span className="text-hulk-400 neon-text">Join</span> Hulk Fitness?
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Start your fitness journey today and experience the Hulk Fitness difference.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-x-4"
            >
              <Link to="/contact" className="btn btn-primary">
                Join Now
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Schedule a Tour
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MembershipPage;