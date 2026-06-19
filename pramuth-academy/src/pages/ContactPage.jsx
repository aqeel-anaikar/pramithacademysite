import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle,
  AlertCircle,
  Building,
  Navigation,
  Car,
  Train,
  Bus,
  Globe,
  Headphones,
  MessageCircle,
  Calendar,
  Users,
  Award,
  ChevronRight
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ submitted: false, success: false, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you! Our team will get back to you within 24 hours.'
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Head Office",
      details: ["Perungudi, Chennai - 600096", "Tamil Nadu, India"],
      color: "from-red-500 to-rose-500",
      action: "https://maps.google.com/?q=Perungudi,Chennai"
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+91 98765 43210", "+91 98765 43211"],
      color: "from-green-500 to-emerald-500",
      action: "tel:+919876543210"
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: ["pramithacademy@gamil.com"],
      color: "from-blue-500 to-cyan-500",
      action: "mailto:pramithacademy@gamil.com"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Monday - Friday: 9:00 AM - 7:00 PM", "Saturday: 10:00 AM - 5:00 PM"],
      color: "from-purple-500 to-pink-500",
      action: null
    }
  ];

  const branches = [
    {
      location: "Head Office - Perungudi",
      address: "No. 123, Rajiv Gandhi Salai, Perungudi, Chennai - 600096",
      phone: "+91 98765 43210",
      email: "pramithacademy@gamil.com",
      mapLink: "https://maps.google.com/?q=Perungudi,Chennai"
    },
    {
      location: "Coimbatore Branch",
      address: "No. 456, Avinashi Road, Peelamedu, Coimbatore - 641004",
      phone: "+91 98765 43212",
      email: "pramithacademy@gamil.com",
      mapLink: "https://maps.google.com/?q=Peelamedu,Coimbatore"
    },
    {
      location: "Madurai Branch",
      address: "No. 789, Alagarkoil Road, Madurai - 625002",
      phone: "+91 98765 43213",
      email: "pramithacademy@gamil.com",
      mapLink: "https://maps.google.com/?q=Madurai"
    },
    {
      location: "Salem Branch",
      address: "No. 321, Omalur Main Road, Salem - 636004",
      phone: "+91 98765 43214",
      email: "pramithacademy@gamil.com",
      mapLink: "https://maps.google.com/?q=Salem"
    }
  ];

  const faqs = [
    {
      question: "How can I enroll for a course?",
      answer: "You can enroll by filling out the contact form, calling our helpline, or visiting our head office at Perungudi, Chennai."
    },
    {
      question: "Do you provide placement assistance?",
      answer: "Yes, we provide 100% placement assistance with our extensive network of 500+ corporate partners including Cognizant, TCS, Infosys, and more."
    },
    {
      question: "What are the course fees?",
      answer: "Course fees vary based on the program. Please contact us for detailed fee structure and scholarship opportunities."
    },
    {
      question: "Do you offer online classes?",
      answer: "Yes, we offer both online and offline classes through our AI-powered platform LearnSpire.ai."
    }
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-white to-orange-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm mb-6">
              <Headphones size={16} className="mr-2" />
              24/7 Support Available
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Get in{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Have questions? We're here to help. Reach out to us anytime, and our team will get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                ))}
                {info.action && (
                  <a 
                    href={info.action} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-amber-600 text-sm font-semibold hover:text-amber-700 transition"
                  >
                    {info.title === "Phone Numbers" ? "Call Now →" : info.title === "Email Addresses" ? "Send Email →" : "Get Directions →"}
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-xl"
            >
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Send us a Message</h2>
                <p className="text-gray-600">Fill out the form below and we'll get back to you shortly</p>
              </div>

              {formStatus.submitted && (
                <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                  formStatus.success ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {formStatus.success ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="What is this regarding?"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Map & Location Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Map */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                <div className="h-64 bg-gray-200 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15551.30757917684!2d80.21869695!3d12.969408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d9d8b9c9c9d%3A0x9c9c9c9c9c9c9c9c!2sPerungudi%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Pramith Academy Location"
                  ></iframe>
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <Building className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">Head Office - Perungudi</h3>
                      <p className="text-gray-600 text-sm">
                        Location details available on request
                      </p>
                      <div className="flex gap-3 mt-3">
                        <a 
                          href="https://maps.google.com/?q=Perungudi,Chennai" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-amber-600 text-sm font-semibold hover:text-amber-700 transition flex items-center gap-1"
                        >
                          <Navigation size={14} /> Get Directions
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MessageCircle size={20} className="text-amber-500" />
                  Quick Connect
                </h3>
                <div className="space-y-3">
                  <a href="tel:+919876543210" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition group">
                    <span className="flex items-center gap-2">
                      <Phone size={18} className="text-green-500" />
                      <span className="text-gray-700">Call Us</span>
                    </span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition">→</span>
                  </a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition group">
                    <span className="flex items-center gap-2">
                      <MessageCircle size={18} className="text-green-500" />
                      <span className="text-gray-700">WhatsApp</span>
                    </span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition">→</span>
                  </a>
                  <a href="mailto:pramithacademy@gamil.com" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition group">
                    <span className="flex items-center gap-2">
                      <Mail size={18} className="text-blue-500" />
                      <span className="text-gray-700">Email Us</span>
                    </span>
                    <span className="text-amber-600 group-hover:translate-x-1 transition">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branch Offices section removed per request */}

      {/* FAQs Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our courses and services
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-start gap-2">
                  <span className="text-amber-500">Q.</span> {faq.question}
                </h3>
                <p className="text-gray-600 pl-6">
                  <span className="text-green-500 font-semibold">A.</span> {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Connect Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-12 shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Connect With Us
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Follow us on social media for updates, success stories, and career tips
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
                  <Globe size={22} className="text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
                  <MessageCircle size={22} className="text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
                  <Users size={22} className="text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
                  <Award size={22} className="text-white" />
                </a>
            </div>
            <p className="text-white/80 mt-8 text-sm">
              📍 Head Office: Perungudi, Chennai - 600096 | 📞 +91 98765 43210
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;