import React, { useState, useEffect } from 'react';
import img1 from '../assets/team/1.jpeg';
import img2 from '../assets/team/2.jpeg';
import img3 from '../assets/team/3.jpeg';
import img4 from '../assets/team/4.jpeg';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Award, 
  TrendingUp, 
  Users, 
  Briefcase, 
  Star, 
  ChevronRight,
  CheckCircle,
  GraduationCap,
  Building,
  Globe,
  Clock,
  Brain,
  Cpu,
  Zap,
  Shield,
  BarChart3,
  Sparkles,
  Rocket,
  Target
} from 'lucide-react';

const HomePage = ({ setActivePage }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [lmsRef, lmsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const features = [
    { icon: Award, title: 'Industry Recognized', desc: 'Certifications accepted by top companies' },
    { icon: TrendingUp, title: 'High Placement Rate', desc: '98% placement success record' },
    { icon: Users, title: 'Expert Trainers', desc: '10+ years industry experience' },
    { icon: Briefcase, title: 'Corporate Ready', desc: 'Real-world project training' },
  ];

  // LearnSpire.ai USP Features
  const lmsFeatures = [
    { 
      icon: Brain, 
      title: 'AI-Powered Personalization', 
      desc: 'Adaptive learning paths tailored to each student\'s pace and style',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      icon: Cpu, 
      title: 'Smart Content Recommendation', 
      desc: 'Intelligent algorithm suggests relevant courses and resources',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: BarChart3, 
      title: 'Real-time Analytics', 
      desc: 'Track progress, identify gaps, and get actionable insights',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: Zap, 
      title: 'Instant Feedback System', 
      desc: 'AI-graded assessments with immediate performance analysis',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      icon: Shield, 
      title: 'Secure & Scalable', 
      desc: 'Enterprise-grade security with 99.9% uptime guarantee',
      color: 'from-red-500 to-rose-500'
    },
    { 
      icon: Sparkles, 
      title: 'Gamified Learning', 
      desc: 'Engaging badges, leaderboards, and rewards system',
      color: 'from-indigo-500 to-purple-500'
    },
  ];

  const aiCapabilities = [
    'Automated Resume Screening',
    'Mock Interview Bot',
    'Skill Gap Analysis',
    'Career Path Prediction',
    'Personalized Job Alerts',
    'Industry Trend Forecast'
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm mb-6">
                <Award size={16} className="mr-2" />
                India's #1 Placement Training Institute
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
                Gateway for Your{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Future Success
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Empowering students and professionals with industry-ready skills. 
                Trusted by 500+ Top Universities, Colleges, and Fortune 500 Companies.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setActivePage('courses')}
                  className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
                >
                  Explore Courses <ChevronRight size={18} />
                </button>
                <button className="px-8 py-3 border-2 border-amber-500 text-amber-600 rounded-full font-semibold hover:bg-amber-50 transition-all duration-300">
                  Watch Demo
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-2xl font-bold text-gray-800">10,000+</p>
                  <p className="text-sm text-gray-500">Students Placed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">500+</p>
                  <p className="text-sm text-gray-500">Corporate Partners</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">98%</p>
                  <p className="text-sm text-gray-500">Placement Rate</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-56 md:h-80 lg:h-[520px]">
                {/* Banner carousel cycling between images; fixed responsive height so all images match */}
                <BannerCarousel />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-lg p-3 shadow-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500" />
                    <p className="text-sm font-semibold text-gray-800">100% Placement Assistance Guaranteed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LearnSpire.ai - AI Based LMS Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={lmsRef}
            initial={{ opacity: 0, y: 30 }}
            animate={lmsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-sm mb-4">
              <Brain size={16} className="mr-2" />
              Powered by Advanced AI
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
              Meet{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                LearnSpire.ai
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our revolutionary AI-powered Learning Management System that personalizes education 
              and accelerates career readiness like never before
            </p>
          </motion.div>

          {/* Main USP Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={lmsInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-16"
          >
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4">
                  <Rocket className="w-8 h-8 text-purple-500" />
                  <h3 className="text-2xl font-bold text-gray-800">Our Unique USP</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  LearnSpire.ai is not just an LMS - it's your personal AI mentor that understands 
                  your learning patterns, identifies skill gaps, and creates a customized roadmap 
                  to your dream career.
                </p>
                <div className="space-y-3">
                  {[
                    '95% faster skill acquisition',
                    '3x better retention rates',
                    'Personalized to each student',
                    '24/7 AI learning assistant'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-500" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-8 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                  Experience LearnSpire.ai <Sparkles size={18} />
                </button>
              </div>
              <div className="relative bg-gradient-to-br from-purple-600 to-pink-600 p-8 md:p-12 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-4">AI + ML</div>
                  <p className="text-lg mb-6">Intelligent Learning Platform</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 rounded-lg p-3 backdrop-blur">
                      <div className="text-2xl font-bold">10K+</div>
                      <div className="text-sm">Active Learners</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-3 backdrop-blur">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm">Satisfaction Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Features Grid */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={lmsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mb-10"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                Revolutionary{' '}
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  AI Capabilities
                </span>
              </h3>
              <p className="text-gray-600">What makes LearnSpire.ai the smartest LMS in the industry</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lmsFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={lmsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} rounded-full filter blur-2xl opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI Capabilities Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={lmsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 md:p-10"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-6 h-6 text-purple-600" />
                  <h3 className="text-2xl font-bold text-gray-800">AI-Driven Placement Readiness</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Our AI engine doesn't just teach - it prepares you for real interviews and job scenarios
                </p>
                <div className="flex flex-wrap gap-3">
                  {aiCapabilities.map((cap, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white rounded-full text-sm text-purple-700 shadow-sm">
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="bg-white rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Brain className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">AI Learning Assistant</p>
                      <p className="text-xs text-gray-500">Always available 24/7</p>
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <p className="text-sm text-gray-700">"Based on your recent performance, I recommend focusing on Data Structures & Algorithms. Here's a personalized study plan..."</p>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-gray-400 ml-1">AI is typing...</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Pramith Academy?
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide industry-focused training that bridges the gap between academia and corporate expectations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-amber-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              We Serve Leading{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Institutions & Corporations
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Partnered with top universities, colleges, and MNCs to deliver placement-ready talent
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-8 h-8 text-amber-500" />
                <h3 className="text-xl font-bold text-gray-800">Top Universities & Colleges</h3>
              </div>
              <ul className="space-y-3">
                {['IITs & NITs', 'Top Private Universities', 'Autonomous Colleges', 'Engineering & Management Institutes'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={16} className="text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Building className="w-8 h-8 text-amber-500" />
                <h3 className="text-xl font-bold text-gray-800">Corporate & MNC Partners</h3>
              </div>
              <ul className="space-y-3">
                {['Fortune 500 Companies', 'IT & Software Giants', 'Banking & Finance', 'Consulting Firms'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <CheckCircle size={16} className="text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300">
              Become a Partner → 
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-12 shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Launch Your Career?
            </h2>
              <p className="text-white/90 mb-8 text-lg">
              Join 10,000+ successful students who transformed their careers with Pramith Academy
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => setActivePage('courses')}
                className="px-8 py-3 bg-white text-amber-600 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                View Courses
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

// Simple banner carousel component that toggles between two images
function BannerCarousel() {
  const images = [img1, img2, img3, img4];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <img
      src={images[index]}
      alt={`Banner ${index + 1}`}
      className={`w-full h-full object-cover ${images[index] === img4 ? 'object-bottom' : 'object-top'}`}
      onError={(e) => {
        // graceful fallback to placeholder if files missing
        e.target.onerror = null;
        e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop';
      }}
    />
  );
}