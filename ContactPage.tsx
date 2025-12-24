import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  const phoneNumber = '918890180831';

  const message = `
📩 *New Contact Form Message*

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Phone: ${formData.phone || 'Not provided'}

📌 Subject: ${formData.subject}

💬 Message:
${formData.message}
  `;

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  // Open WhatsApp
  window.open(whatsappURL, '_blank');

  // UI feedback
  setIsSubmitting(false);
  setSubmitted(true);

  setFormData({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  setTimeout(() => {
    setSubmitted(false);
  }, 5000);
};

  
  return (
    <div>
      {/* Hero Section */}
      <Hero 
        title="Contact Us"
        subtitle="Get in touch with our team for inquiries, feedback, or to schedule a visit."
        buttonText="Message Us"
        buttonLink="#contact-form"
      />

      {/* Contact Info Section */}
      <section className="py-20 bg-dark-400">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle 
                title="Get In Touch"
                subtitle="We're here to answer any questions you may have about Hulk Fitness Gym."
              />
              
              <div className="mt-8 space-y-6">
                <motion.div 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-dark-300 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-hulk-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Our Location</h3>
                    <p className="text-gray-400">123 Fitness Street, Muscle City, MC 12345</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="bg-dark-300 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-hulk-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone Number</h3>
                    <p className="text-gray-400">(555) 123-4567</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="bg-dark-300 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-hulk-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email Address</h3>
                    <p className="text-gray-400">info@hulkfitnessgym.com</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="bg-dark-300 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-hulk-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Operating Hours</h3>
                    <p className="text-gray-400">Monday - Friday: 5:00 AM - 11:00 PM</p>
                    <p className="text-gray-400">Saturday: 6:00 AM - 10:00 PM</p>
                    <p className="text-gray-400">Sunday: 7:00 AM - 9:00 PM</p>
                  </div>
                </motion.div>
              </div>
              
              {/* Map (placeholder) */}
              <motion.div 
                className="mt-8 h-64 bg-dark-300 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059353029!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sca!4v1589486806537!5m2!1sen!2sca" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gym Location Map"
                ></iframe>
              </motion.div>
            </div>
            
            {/* Contact Form */}
            <motion.div 
              id="contact-form"
              className="bg-dark-300 p-8 rounded-lg"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              
              {submitted ? (
                <div className="bg-hulk-500/20 text-hulk-400 p-4 rounded-lg mb-6">
                  <p className="font-medium">Thank you for your message!</p>
                  <p className="text-sm mt-1">We've received your inquiry and will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-dark-400 border border-dark-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hulk-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-dark-400 border border-dark-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hulk-500"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-dark-400 border border-dark-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hulk-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-dark-400 border border-dark-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hulk-500"
                      >
                        <option value="">Select a subject</option>
                        <option value="Membership Inquiry">Membership Inquiry</option>
                        <option value="Class Information">Class Information</option>
                        <option value="Personal Training">Personal Training</option>
                        <option value="Facilities">Facilities</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 bg-dark-400 border border-dark-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hulk-500"
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`btn btn-primary w-full flex justify-center items-center ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="inline-flex items-center">
                        Send Message <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-300">
        <div className="container">
          <SectionTitle 
            title="Common Questions"
            subtitle="Quick answers to frequently asked questions."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <motion.div 
              className="bg-dark-400 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold mb-2">How do I schedule a tour of the gym?</h3>
              <p className="text-gray-400">You can schedule a tour by filling out the contact form above, calling us directly, or stopping by during our operating hours.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-2">How do I sign up for a membership?</h3>
              <p className="text-gray-400">You can sign up online through our website, in person at our facility, or by contacting our membership team directly.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-2">What's your cancellation policy?</h3>
              <p className="text-gray-400">For month-to-month memberships, we require 30 days written notice for cancellation. Annual memberships require completion of the contract term.</p>
            </motion.div>
            
            <motion.div 
              className="bg-dark-400 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-2">Do you offer corporate memberships?</h3>
              <p className="text-gray-400">Yes, we offer special rates for corporate groups. Please contact our corporate accounts team for more information and to discuss your company's needs.</p>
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
              Ready to <span className="text-hulk-400 neon-text">Visit</span> Us?
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Come see our facilities and experience the Hulk Fitness difference for yourself.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a href="#contact-form" className="btn btn-primary">
                Schedule a Tour
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
