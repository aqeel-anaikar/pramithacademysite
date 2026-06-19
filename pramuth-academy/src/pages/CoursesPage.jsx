import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Briefcase, 
  GraduationCap, 
  Star, 
  Target, 
  Brain, 
  Users, 
  ChevronRight,
  CheckCircle,
  Clock,
  Award,
  BarChart3,
  TrendingUp,
  Sparkles,
  Rocket,
  Building,
  FileText,
  Mic,
  Calendar,
  Zap,
  Shield,
  Code,
  Database,
  Globe,
  PenTool,
  MessageCircle,
  Users as UsersIcon,
  Lightbulb,
  Heart,
  Handshake
} from 'lucide-react';

const CoursesPage = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courseCategories = [
    { id: 'all', name: 'All Courses', icon: Briefcase },
    { id: 'placement', name: 'Placement Training', icon: Target },
    { id: 'campus', name: 'Campus Recruitment', icon: Building },
    { id: 'company', name: 'Company Specific', icon: Star },
    { id: 'aptitude', name: 'Aptitude', icon: Brain },
    { id: 'softskill', name: 'Soft Skills', icon: Users },
  ];

  const courses = [
    // Placement Assistance Training
    {
      id: 1,
      title: "Placement Assistance Training",
      category: "placement",
      duration: "2 Months",
      level: "Beginner to Advanced",
      students: "5,000+",
      rating: 4.8,
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      features: [
        "Resume Building & LinkedIn Optimization",
        "Mock Interviews with Industry Experts",
        "Company-specific Preparation",
        "Placement Drive Assistance",
        "Interview Tracking & Feedback",
        "Offer Letter Negotiation Tips"
      ],
      description: "Comprehensive placement preparation program designed to make you job-ready with personalized guidance and support."
    },
    // Campus Requirement Training
    {
      id: 2,
      title: "Campus Requirement Training",
      category: "campus",
      duration: "3 Months",
      level: "Intermediate",
      students: "3,200+",
      rating: 4.7,
      icon: Building,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      features: [
        "Campus Recruitment Process Overview",
        "Group Discussion Strategies",
        "PPT Making & Presentation Skills",
        "Company-specific Campus Drives",
        "Previous Year Paper Analysis",
        "HR Interview Preparation"
      ],
      description: "Specialized training for campus placements focusing on what top recruiters look for in fresh graduates."
    },
    // Dream & Super Dream Training
    {
      id: 3,
      title: "Dream & Super Dream Training",
      category: "placement",
      duration: "4 Months",
      level: "Advanced",
      students: "2,800+",
      rating: 4.9,
      icon: Star,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      features: [
        "High Package Company Preparation",
        "Advanced DSA & System Design",
        "Product-based Company Focus",
        "Competitive Programming",
        "Leadership Assessment Training",
        "Salary Negotiation Mastery"
      ],
      description: "Elite training program for students targeting top-tier companies with highest salary packages."
    },
    // Company Specific Training
    {
      id: 4,
      title: "Company Specific Training",
      category: "company",
      duration: "1.5 Months",
      level: "All Levels",
      students: "4,500+",
      rating: 4.8,
      icon: Briefcase,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      features: [
        "Amazon-focused Training",
        "Google Interview Preparation",
        "Microsoft Certification Track",
        "TCS & Infosys Patterns",
        "Startup Interview Prep",
        "MNC-specific Coding Challenges"
      ],
      description: "Tailored training for specific companies based on their unique recruitment processes and requirements."
    },
    // Aptitude Training
    {
      id: 5,
      title: "Aptitude Training",
      category: "aptitude",
      duration: "2 Months",
      level: "Beginner",
      students: "8,000+",
      rating: 4.6,
      icon: Brain,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50",
      features: [
        "Quantitative Aptitude Mastery",
        "Logical Reasoning Skills",
        "Verbal Ability Enhancement",
        "Data Interpretation",
        "Speed Maths Techniques",
        "Mock Test Series"
      ],
      description: "Complete aptitude preparation covering all sections tested in placement examinations."
    },
    // Soft Skill Training
    {
      id: 6,
      title: "Soft Skill Training",
      category: "softskill",
      duration: "1.5 Months",
      level: "All Levels",
      students: "6,500+",
      rating: 4.7,
      icon: Users,
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      features: [
        "Communication Skills",
        "Body Language Mastery",
        "Team Collaboration",
        "Leadership Development",
        "Time Management",
        "Emotional Intelligence"
      ],
      description: "Essential soft skills training to help you stand out in interviews and workplace environments."
    },
    // Employability Skill Training
    {
      id: 7,
      title: "Employability Skill Training",
      category: "placement",
      duration: "2.5 Months",
      level: "Intermediate",
      students: "4,200+",
      rating: 4.8,
      icon: TrendingUp,
      color: "from-teal-500 to-green-500",
      bgColor: "bg-teal-50",
      features: [
        "Corporate Etiquette",
        "Professional Email Writing",
        "Meeting & Presentation Skills",
        "Networking Strategies",
        "Personal Branding",
        "Career Planning & Growth"
      ],
      description: "Comprehensive employability training to bridge the gap between academic knowledge and industry expectations."
    }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  const stats = [
    { label: "Total Courses", value: "15+", icon: BookOpen },
    { label: "Students Trained", value: "25,000+", icon: Users },
    { label: "Placement Rate", value: "96%", icon: TrendingUp },
    { label: "Corporate Partners", value: "500+", icon: Building },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-white to-orange-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Training Programs
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive training solutions designed to make you industry-ready and placement-ready
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-amber-500">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-gray-50 sticky top-16 md:top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {courseCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md transform scale-105'
                    : 'bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-600 border border-gray-200'
                }`}
              >
                <category.icon size={18} />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-gray-50" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
          >
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  {/* Course Header */}
                  <div className={`${course.bgColor} p-6 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className={`w-14 h-14 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center shadow-md mb-4`}>
                          <course.icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users size={14} />
                            {course.students}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-white/80 rounded-full px-2 py-1">
                        <Star size={14} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Course Body */}
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    
                    {/* Key Features */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-500" />
                        Key Highlights
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {course.features.slice(0, 4).map((feature, i) => (
                          <div key={i} className="flex items-center gap-1 text-xs text-gray-600">
                            <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex gap-3 mt-6">
                      <button className="flex-1 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm">
                        Enroll Now
                      </button>
                      <a
                        href="https://demo.learnspire.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-amber-500 text-amber-600 rounded-lg font-semibold hover:bg-amber-50 transition-all duration-300 text-sm flex items-center justify-center"
                      >
                        LearnSpire.ai Login
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Special Programs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Specialized{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Training Programs
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Additional specialized programs to boost your career prospects
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Corporate Readiness Program",
                icon: Building,
                desc: "3-month intensive program with live corporate projects",
                color: "from-blue-500 to-cyan-500"
              },
              {
                title: "Leadership Development",
                icon: Star,
                desc: "For future managers and team leaders",
                color: "from-purple-500 to-pink-500"
              },
              {
                title: "International Placement Prep",
                icon: Globe,
                desc: "For overseas job opportunities",
                color: "from-green-500 to-emerald-500"
              }
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
                  <program.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-gray-600 text-sm">{program.desc}</p>
                <button className="mt-4 text-amber-500 font-semibold text-sm flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ChevronRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why Our Training{' '}
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Stands Out?
                </span>
              </h2>
              <div className="space-y-4">
                {[
                  "Industry-expert trainers with 10+ years experience",
                  "Live projects & real-world case studies",
                  "Personalized mentoring & career guidance",
                  "Mock interviews with HRs from top companies",
                  "Placement assistance until you get hired",
                  "Flexible learning schedules (Weekend/Weekday batches)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-8 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300">
                Get Free Career Counseling
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Success Story</h3>
                    <p className="text-sm text-gray-500">Our student's journey</p>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <p className="text-gray-700 italic">"The placement training at Pramith Academy completely transformed my approach. I landed my dream job at Amazon with a 24 LPA package!"</p>
                  <p className="font-semibold text-gray-800 mt-2">— Rahul Sharma, Software Engineer</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Award size={16} className="text-amber-500" />
                  <span>Trusted by 500+ companies for campus hiring</span>
                </div>
              </div>
            </motion.div>
          </div>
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
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Get personalized course recommendations based on your career goals
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-amber-600 rounded-full font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                View Schedule
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
                Talk to Advisor
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Helper import for BookOpen icon
import { BookOpen } from 'lucide-react';

export default CoursesPage;