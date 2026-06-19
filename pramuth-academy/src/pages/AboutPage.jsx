import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users, 
  Briefcase, 
  TrendingUp,
  CheckCircle,
  Star,
  Calendar,
  MapPin,
  Quote,
  ChevronRight,
  GraduationCap,
  Building,
  Globe,
  Shield,
  Lightbulb,
  Rocket,
  Handshake,
  Zap,
  Clock,
  BookOpen,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Pause,
  Play,
  Building2,
  University,
  Factory
} from 'lucide-react';
import senthilImg from '../assets/team/senthil-kumar.png';

const AboutPage = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [missionRef, missionInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [carouselRef, carouselInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  // Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const carouselIntervalRef = useRef(null);

  const milestones = [
    { year: "2015", title: "Founded", desc: "Started with a vision to bridge the industry-academia gap" },
    { year: "2017", title: "First Partnership", desc: "Partnered with 50+ top colleges across India" },
    { year: "2019", title: "Corporate Wing", desc: "Launched corporate training division for MNCs" },
    { year: "2021", title: "LearnSpire.ai", desc: "Launched AI-powered learning platform" },
    { year: "2023", title: "25,000+ Students", desc: "Milestone of training 25,000+ successful students" },
    { year: "2024", title: "Global Expansion", desc: "Expanded to international markets" },
  ];

  const values = [
    { icon: Heart, title: "Student First", desc: "Every decision prioritizes student success and career growth" },
    { icon: Shield, title: "Integrity", desc: "Transparent practices and honest guidance at all times" },
    { icon: Rocket, title: "Innovation", desc: "Constantly evolving with industry trends and technology" },
    { icon: Handshake, title: "Partnership", desc: "Building lasting relationships with corporates and institutions" },
    { icon: Star, title: "Excellence", desc: "Striving for the highest quality in everything we do" },
    { icon: Globe, title: "Inclusivity", desc: "Creating opportunities for students from all backgrounds" },
  ];

  // Trusted Institutions & Corporate Partners for Carousel
  const trustedPartners = [
    { name: "Accenture", logo: "/images/partners/Accenture.png", type: "Corporate" },
    { name: "Dell Technologies", logo: "/images/partners/Dell.png", type: "Corporate" },
    { name: "IBM", logo: "/images/partners/IBM.svg", type: "Corporate" },
    { name: "Infosys", logo: "/images/partners/Infosys.png", type: "Corporate" },
    { name: "Microsoft", logo: "/images/partners/Microsoft.webp", type: "Corporate" },
    { name: "PSG College of Technology", logo: "/images/partners/PSG.png", type: "Institution" },
    { name: "SRM University", logo: "/images/partners/SRM.png", type: "Institution" },
    { name: "Wipro", logo: "/images/partners/Wipro.png", type: "Corporate" },
    { name: "Amazon", logo: "/images/partners/amazon.webp", type: "Corporate" },
    { name: "Google", logo: "/images/partners/google.png", type: "Corporate" },
    { name: "TCS", logo: "/images/partners/tcs.png", type: "Corporate" },
    { name: "Anna University", logo: "/images/partners/anna.png", type: "Institution" },
    { name: "Cognizant (CTS)", logo: "/images/partners/cts.jpg", type: "Corporate" },
    { name: "VIT University", logo: "/images/partners/vit.png", type: "Institution" },
  ];

  // Duplicate array for seamless infinite loop
  const extendedPartners = [...trustedPartners, ...trustedPartners, ...trustedPartners];
  const itemsToShow = 5; // Number of logos visible at once
  const totalItems = extendedPartners.length;

  // Auto-play carousel logic
  useEffect(() => {
    if (isAutoPlaying && !isPaused) {
      carouselIntervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % (trustedPartners.length));
      }, 3000); // Change every 3 seconds
    }
    return () => {
      if (carouselIntervalRef.current) {
        clearInterval(carouselIntervalRef.current);
      }
    };
  }, [isAutoPlaying, isPaused, trustedPartners.length]);

  const nextSlide = () => {
    setIsPaused(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % trustedPartners.length);
    setTimeout(() => setIsPaused(false), 5000); // Resume auto-play after 5 seconds
  };

  const prevSlide = () => {
    setIsPaused(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + trustedPartners.length) % trustedPartners.length);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const getVisibleLogos = () => {
    const logos = [];
    for (let i = 0; i < itemsToShow; i++) {
      const index = (currentIndex + i) % trustedPartners.length;
      logos.push(trustedPartners[index]);
    }
    return logos;
  };

  const achievements = [
    { number: "25,000+", label: "Students Trained", icon: Users },
    { number: "500+", label: "Corporate Partners", icon: Building },
    { number: "98%", label: "Placement Rate", icon: TrendingUp },
    { number: "150+", label: "Expert Trainers", icon: Users },
    { number: "50+", label: "Cities Covered", icon: MapPin },
    { number: "4.9", label: "Student Rating", icon: Star },
  ];

  // Updated Leadership Team - Focus on Senthil Kumar
  const leadershipTeam = [
    {
      name: "Senthil Kumar",
      role: "Founder & CEO",
      experience: "10+ years at Cognizant | 9+ years in Placement Training",
      expertise: "Corporate Relations, Placement Strategy, Student Mentoring",
      image: senthilImg,
      fallbackImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop",
      companyLogo: "/images/partners/cognizant-logo.png",
      achievements: [
        "Placed 10,000+ students in top MNCs",
        "Trained 500+ institutions across Tamil Nadu",
        "Specialized in Dream & Super Dream packages"
      ],
      bio: "With over a decade of experience at Cognizant and nearly a decade dedicated to placement training, Senthil Kumar has been instrumental in shaping the careers of thousands of students across Tamil Nadu. His deep understanding of corporate requirements and commitment to student success has made Pramith Academy the most trusted placement training partner for top institutions."
    }
  ];

  // Additional team members removed per update (cards/photos deleted)

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-white to-orange-50 py-20 md:py-28 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm mb-6">
              <Award size={16} className="mr-2" />
              Since 2015
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Pramith Academy
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Tamil Nadu's leading placement readiness training company, bridging the gap between academic education and industry requirements since 2015.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Journey
                </span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2015 by Senthil Kumar, Pramith Academy started with a vision to transform placement training in Tamil Nadu. With a strong foundation from his decade-long experience at Cognizant, Senthil identified the critical gap between academic education and corporate expectations.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Over the past 9+ years, we have evolved into Tamil Nadu's most trusted placement readiness training company, partnering with top institutions across the state and Fortune 500 companies nationwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we take pride in having trained over 25,000 students, facilitated placements in top MNCs, and built a network of 500+ corporate partners. Our unique approach combines industry-expert trainers, AI-powered learning platforms, and personalized mentoring.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-8 shadow-xl">
                <div className="relative">
                  <Quote className="w-12 h-12 text-amber-500 opacity-50 absolute -top-4 -left-4" />
                  <p className="text-xl italic text-gray-700 leading-relaxed relative z-10 pl-8">
                    Our mission is to make every student placement-ready, regardless of their background or the college they come from.
                  </p>
                  <p className="text-amber-600 font-semibold mt-4 text-right">
                    — Senthil Kumar, CEO, Pramith Academy
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50" ref={missionRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={missionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be Tamil Nadu's most trusted placement readiness training partner, empowering every student to achieve their dream career and helping organizations find the talent they need to thrive in the digital age.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={missionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To bridge the industry-academia gap across Tamil Nadu through innovative training programs, AI-powered learning solutions, and personalized career guidance that makes every student placement-ready.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Institutions & Corporate Partners Carousel */}
      <section className="py-20 bg-white" ref={carouselRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={carouselInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Trusted by{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Leading Institutions & Corporates
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proud partners in shaping careers across Tamil Nadu and beyond
            </p>
          </motion.div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-50 transition-all duration-300"
            >
              <ChevronLeft size={20} className="text-amber-600" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-50 transition-all duration-300"
            >
              <ChevronRightIcon size={20} className="text-amber-600" />
            </button>

            {/* Auto-play Toggle Button */}
            <button
              onClick={toggleAutoPlay}
              className="absolute top-0 right-0 mt-4 mr-4 z-10 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-amber-100 transition-all duration-300"
            >
              {isAutoPlaying ? <Pause size={14} className="text-amber-600" /> : <Play size={14} className="text-amber-600" />}
            </button>

            {/* Carousel Track */}
            <div className="overflow-hidden mx-8">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
              >
                {extendedPartners.map((partner, index) => (
                  <div
                    key={`${partner.name}-${index}`}
                    className="flex-shrink-0 px-4"
                    style={{ width: `${100 / itemsToShow}%` }}
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="h-20 flex items-center justify-center">
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-h-16 w-auto object-contain"
                          onError={(e) => {
                            e.target.src = `https://placehold.co/120x60/f59e0b/white?text=${partner.name.charAt(0)}`;
                          }}
                        />
                      </div>
                      <p className="text-center text-sm font-semibold text-gray-700 mt-3">{partner.name}</p>
                      <p className="text-center text-xs text-amber-600 mt-1">{partner.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {trustedPartners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsPaused(true);
                    setTimeout(() => setIsPaused(false), 5000);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'w-8 bg-amber-500' : 'w-2 bg-gray-300 hover:bg-amber-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">500+</div>
              <div className="text-sm text-gray-500">Corporate Partners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">200+</div>
              <div className="text-sm text-gray-500">Institution Partners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">25K+</div>
              <div className="text-sm text-gray-500">Students Placed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">98%</div>
              <div className="text-sm text-gray-500">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Values
              </span>
            </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Pramith Academy
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Leadership - Focus on Senthil Kumar */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Leadership
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Driven by passion, guided by experience
            </p>
          </motion.div>

          {/* Senthil Kumar - CEO Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl overflow-hidden shadow-2xl mb-12"
          >
            <div className="grid md:grid-cols-3 gap-0">
              {/* Image Section */}
              <div className="relative h-96 md:h-auto">
                <img
                  src={leadershipTeam[0].image}
                  alt={leadershipTeam[0].name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = leadershipTeam[0].fallbackImage;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 md:bottom-auto md:top-6 md:left-auto md:right-6">
                  <div className="bg-white/90 backdrop-blur rounded-lg p-3 inline-flex items-center gap-2">
                    <img 
                      src={leadershipTeam[0].companyLogo} 
                      alt="Cognizant" 
                      className="h-6 w-auto"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <span className="text-sm font-semibold text-gray-700">10+ Years at Cognizant</span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="md:col-span-2 p-8 md:p-10">
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-gray-800">{leadershipTeam[0].name}</h3>
                  <p className="text-xl text-amber-600 font-semibold mt-1">{leadershipTeam[0].role}</p>
                </div>
                
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-3 py-1 bg-white rounded-full text-sm text-gray-600 shadow-sm">
                    {leadershipTeam[0].experience}
                  </span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm text-gray-600 shadow-sm">
                    Placement Training Facilitator
                  </span>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  {leadershipTeam[0].bio}
                </p>

                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {leadershipTeam[0].achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{achievement}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-4 border-t border-amber-200">
                  <button className="px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm">
                    Connect on LinkedIn
                  </button>
                  <button className="px-5 py-2 border border-amber-500 text-amber-600 rounded-lg font-semibold hover:bg-amber-50 transition-all duration-300 text-sm">
                    Book a Session
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Other team member cards removed */}
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Impact
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Numbers that reflect our commitment to student success across Tamil Nadu
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <achievement.icon className="w-7 h-7 text-amber-600" />
                </div>
                <div className="text-2xl font-bold text-gray-800">{achievement.number}</div>
                <div className="text-xs text-gray-500 mt-1">{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Tamil Nadu Trusts Us?
                </span>
              </h2>
              <div className="space-y-4">
                {[
                  "Industry-recognized certifications with placement guarantee",
                  "Track record of 98% placement success across Tamil Nadu",
                  "Expert trainers with 10+ years corporate experience",
                  "AI-powered personalized learning with LearnSpire.ai",
                  "500+ corporate partnerships including Cognizant, TCS, Infosys",
                  "24/7 student support and personalized mentoring"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-10 h-10 text-amber-500" />
                <h3 className="text-xl font-bold text-gray-800">Accredited & Certified</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Pramith Academy is recognized by leading industry bodies and educational institutions for excellence in placement training across Tamil Nadu.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-white rounded-full text-sm text-amber-700 shadow-sm">NASSCOM Partner</span>
                <span className="px-3 py-1 bg-white rounded-full text-sm text-amber-700 shadow-sm">NSDC Certified</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-12 shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Join 25,000+ successful students who transformed their careers with Pramith Academy
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-amber-600 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Enroll Today
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
                Partner With Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;