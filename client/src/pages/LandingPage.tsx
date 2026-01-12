import { useNavigate } from 'react-router-dom';
import { ShieldCheck, BookOpen, GraduationCap, ChevronRight, Sparkles, Users, Clock, Zap, Globe, Target, BarChart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const featuresRef = useRef(null);
  const statsRef = useRef(null);
  const isMainInView = useInView(mainRef, { once: true });
  const isFeaturesInView = useInView(featuresRef, { once: true });
  const isStatsInView = useInView(statsRef, { once: true });
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animated particles for background
  const ParticleBackground = () => {
    const particles = Array.from({ length: 30 });
    
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        ))}
      </div>
    );
  };

  // Animated gradient orbs
  const GradientOrbs = () => {
    return (
      <>
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2
          }}
        />
      </>
    );
  };

  const features = [
    {
      icon: <BookOpen size={28} />,
      title: "Smart Course Matching",
      description: "AI-driven recommendations tailored to your academic goals and preferences",
      color: "from-blue-500 via-cyan-400 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      delay: 0.1
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Policy-Compliant Enrollment",
      description: "Automated compliance checks ensure seamless course registration",
      color: "from-emerald-500 via-green-400 to-emerald-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
      delay: 0.2
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Academic Analytics",
      description: "Real-time insights and predictive analytics for academic success",
      color: "from-purple-500 via-pink-400 to-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      delay: 0.3
    },
    {
      icon: <Users size={28} />,
      title: "Collaborative Planning",
      description: "Work with advisors and peers to build the perfect schedule",
      color: "from-orange-500 via-amber-400 to-orange-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-amber-50",
      delay: 0.4
    },
    {
      icon: <BarChart size={28} />,
      title: "Performance Tracking",
      description: "Monitor academic progress with detailed analytics and reports",
      color: "from-violet-500 via-purple-400 to-violet-600",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-50",
      delay: 0.5
    },
    {
      icon: <Target size={28} />,
      title: "Goal-Oriented Planning",
      description: "Align your course selection with long-term career objectives",
      color: "from-rose-500 via-pink-400 to-rose-600",
      bgColor: "bg-gradient-to-br from-rose-50 to-pink-50",
      delay: 0.6
    }
  ];

  const stats = [
    { value: "99.9%", label: "Platform Uptime", icon: <Zap className="text-yellow-500" />, color: "from-yellow-400 to-amber-500" },
    { value: "50K+", label: "Active Students", icon: <Users className="text-blue-500" />, color: "from-blue-400 to-cyan-500" },
    { value: "500+", label: "Institutions", icon: <Globe className="text-emerald-500" />, color: "from-emerald-400 to-green-500" },
    { value: "24/7", label: "Support", icon: <Clock className="text-purple-500" />, color: "from-purple-400 to-pink-500" }
  ];

  const testimonials = [
    {
      quote: "This platform transformed how we manage academic enrollment. The intuitive interface and powerful features made our processes 10x more efficient.",
      author: "Dr. Sarah Chen",
      role: "Dean of Academic Affairs, Stanford",
      avatar: "SC",
      color: "from-blue-500 to-cyan-400"
    },
    {
      quote: "The data analytics capabilities gave us insights we never had before. Student success rates have improved significantly since implementation.",
      author: "Michael Rodriguez",
      role: "Director of IT, MIT",
      avatar: "MR",
      color: "from-purple-500 to-pink-400"
    },
    {
      quote: "Policy compliance used to be a nightmare. Now it's completely automated. This platform is a game-changer for academic administration.",
      author: "Prof. James Wilson",
      role: "Head of Analytics, Harvard",
      avatar: "JW",
      color: "from-emerald-500 to-green-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <ParticleBackground />
        <GradientOrbs />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, #6366f1 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/90 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
            >
              <GraduationCap className="text-white" size={28} />
            </motion.div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EduSync
              </span>
              <div className="text-xs text-gray-500 font-medium">Academic Platform</div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <button 
              onClick={() => navigate('/login')}
              className="hidden md:block text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Sign In
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signup')}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all flex items-center gap-2"
            >
              Get Started Free
              <ChevronRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <main ref={mainRef} className="pt-32 pb-20 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isMainInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-center relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-8 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-full border border-blue-200/50"
            >
              <Sparkles size={18} className="text-blue-500" />
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Next-Generation Academic Platform
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
              >
                Transform Your
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="block bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
              >
                Academic Journey
              </motion.span>
            </h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Experience the future of academic enrollment with intelligent course matching, 
              real-time analytics, and seamless policy-compliant registration.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="group px-10 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/40 transition-all flex items-center justify-center gap-3 relative overflow-hidden"
              >
                <span className="relative z-10">Start Free Trial</span>
                <ChevronRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className="px-10 py-4 bg-white/80 backdrop-blur-sm text-gray-900 border-2 border-gray-300/50 rounded-xl font-bold text-lg hover:border-blue-500 hover:shadow-xl transition-all"
              >
                Login
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 50 }}
            animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                <div className="relative bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-white shadow-lg">
                      {stat.icon}
                    </div>
                  </div>
                  <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium mt-2">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Features */}
          <div ref={featuresRef} className="mb-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Everything You Need for
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Academic Success
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Powerful tools designed to streamline your academic journey and maximize success
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: feature.delay }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 ${feature.bgColor} rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500`} />
                  <div className="relative bg-white/95 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all h-full">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} mb-6 shadow-lg`}>
                      <div className="text-white">{feature.icon}</div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 mb-6">{feature.description}</p>
                    <motion.div 
                      className="flex items-center text-blue-600 font-semibold cursor-pointer"
                      whileHover={{ x: 5 }}
                    >
                      Explore feature
                      <ChevronRight className="ml-2" size={18} />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mb-24"
          >
            <h2 className="text-4xl font-bold text-center mb-4">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Trusted by Leading Institutions
              </span>
            </h2>
            <p className="text-gray-600 text-center mb-12 text-lg">
              Join thousands of academic institutions transforming their enrollment processes
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -8 }}
                  className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 shadow-xl"
                >
                  <div className="text-4xl text-gray-200 mb-4">"</div>
                  <p className="text-gray-700 text-lg mb-8 leading-relaxed">{testimonial.quote}</p>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${testimonial.color} flex items-center justify-center text-white font-bold text-lg`}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{testimonial.author}</div>
                      <div className="text-gray-600 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
            className="relative overflow-hidden rounded-3xl mb-20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-x" />
            <div className="relative bg-gradient-to-r from-blue-600/95 via-purple-600/95 to-pink-600/95 p-12 md:p-16 rounded-3xl">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                  Ready to Revolutionize Your Academic Experience?
                </h2>
                <p className="text-blue-100 text-xl mb-10 leading-relaxed">
                  Join the future of academic enrollment today. Start your free trial and experience 
                  the difference.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/signup')}
                    className="px-12 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
                  >
                    Get Started Free
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/login')}
                    className="px-12 py-4 bg-transparent text-white border-2 border-white/50 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
                  >
                    Login
                  </motion.button>
                </div>
                <p className="text-blue-200/80 text-sm mt-8">
                  No credit card required • Free 14-day trial • Full support included
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200/50 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="text-white" size={22} />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EduSync
                </span>
              </div>
              <p className="text-gray-600 max-w-sm">
                Transforming academic enrollment with intelligent technology and seamless experiences.
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-600 mb-2">© 2024 EduSync Academic Platform</p>
              <p className="text-gray-500 text-sm">Built for institutional excellence</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;