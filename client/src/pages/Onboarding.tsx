import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api/axios';
import { 
  UserCircle, 
  GraduationCap, 
  Briefcase, 
  Phone, 
  MapPin, 
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Building2,
  FileText,
  Loader2
} from 'lucide-react';

const Onboarding = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Interactive background effect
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data } = await API.patch(`/auth/complete-profile`, { details: formData });
      const updatedUser = { ...data.result, profileComplete: true };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      const role = updatedUser.role;
      if (role === 'Student') navigate('/student/dashboard');
      else if (role === 'Instructor') navigate('/instructor/dashboard');
      else if (role === 'College Authority') navigate('/authority/dashboard');
      else if (role === 'System Admin') navigate('/admin/dashboard');

    } catch (err) { 
      console.error(err);
      alert("Verification Error: Unable to finalize institutional identity."); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-4 md:p-10 relative overflow-hidden font-sans">
      
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            x: mousePosition.x * 50, 
            y: mousePosition.y * 50,
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            x: mousePosition.x * -50, 
            y: mousePosition.y * -50 
          }}
          className="absolute bottom-0 right-0 w-[30%] h-[30%] bg-blue-50 rounded-full blur-[100px]" 
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] overflow-hidden max-w-5xl w-full flex flex-col md:flex-row border border-white relative z-10"
      >
        
        {/* Left Sidebar: Context Card */}
        <div className="md:w-1/3 bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-800 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Animated pattern overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          
          <div className="relative z-10">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md border border-white/20 shadow-xl"
            >
              <ShieldCheck size={32} className="text-indigo-200" />
            </motion.div>
            
            <h1 className="text-4xl font-black leading-[1.1] tracking-tight mb-6">
              SECURE <br /> IDENTITY <br /> PROTOCOL
            </h1>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/10 rounded-lg"><Building2 size={18}/></div>
                <div>
                  <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Organization</p>
                  <p className="text-lg font-semibold">{user.collegeName || 'EduSync Global'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/10 rounded-lg"><UserCircle size={18}/></div>
                <div>
                  <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Assigned Role</p>
                  <p className="text-lg font-semibold">{user.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12">
             <div className="h-1 w-12 bg-indigo-400 rounded-full mb-4" />
             <p className="text-xs text-indigo-200 font-medium leading-relaxed italic">
               Verification ensures multi-tenant data isolation and academic integrity.
             </p>
          </div>
        </div>

        {/* Right Content: Modern Form */}
        <div className="md:w-2/3 p-8 md:p-14 bg-white/40">
          <div className="mb-10">
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-2">
              <Sparkles size={20} className="text-indigo-600" />
              <span className="text-xs font-black text-indigo-600 uppercase tracking-[0.2em]">Final Step</span>
            </motion.div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Institutional Setup</h2>
            <p className="text-slate-500 mt-2 font-medium">Please provide your official credentials for the <span className="text-indigo-600 underline decoration-2 underline-offset-4">{user.department || 'Administrative'}</span> department.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              
              {/* STUDENT SPECIFIC DATA */}
              <AnimatePresence mode="wait">
                {user.role === 'Student' && (
                  <>
                    <motion.div variants={itemVariants} className="space-y-2">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Official USN / Reg No.</label>
                      <div className="group relative">
                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        <input className="w-full bg-slate-50 p-4 pl-12 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-medium text-slate-800" 
                          placeholder="e.g. 1PI20CS001" onChange={(e) => setFormData({...formData, usn: e.target.value})} required />
                      </div>
                    </motion.div>
                    
                    <motion.div variants={itemVariants} className="space-y-2">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Current Semester</label>
                      <input className="w-full bg-slate-50 p-4 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-medium text-slate-800" 
                        type="number" min="1" max="8" placeholder="e.g. 5" onChange={(e) => setFormData({...formData, semester: e.target.value})} required />
                    </motion.div>
                  </>
                )}

                {/* AUTHORITY & INSTRUCTOR DATA */}
                {(user.role === 'Instructor' || user.role === 'College Authority') && (
                  <>
                    <motion.div variants={itemVariants} className="space-y-2 md:col-span-2">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Professional Designation</label>
                      <div className="group relative">
                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        <input className="w-full bg-slate-50 p-4 pl-12 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-medium text-slate-800" 
                          placeholder="e.g. Senior Associate Professor" onChange={(e) => setFormData({...formData, designation: e.target.value})} required />
                      </div>
                    </motion.div>
                    
                    <motion.div variants={itemVariants} className="space-y-2 md:col-span-2">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Professional Summary / Bio</label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-4 text-slate-400" size={20} />
                        <textarea className="w-full bg-slate-50 p-4 pl-12 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all h-28 font-medium text-slate-800 resize-none" 
                          placeholder="Brief description of your academic background..." onChange={(e) => setFormData({...formData, bio: e.target.value})} />
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* COMMON FIELDS */}
              <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Emergency Contact</label>
                <div className="group relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input className="w-full bg-slate-50 p-4 pl-12 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-medium text-slate-800" 
                    placeholder="+91-XXXXX-XXXXX" onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">Home Location</label>
                <div className="group relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input className="w-full bg-slate-50 p-4 pl-12 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-medium text-slate-800" 
                    placeholder="City, State" onChange={(e) => setFormData({...formData, address: e.target.value})} required />
                </div>
              </motion.div>
            </div>

            <motion.button 
              variants={itemVariants}
              whileHover={{ scale: 1.01, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="w-full bg-indigo-600 text-white p-5 rounded-[1.25rem] font-bold flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-[0_20px_40px_-10px_rgba(79,70,229,0.3)] disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                <>
                  Verify & Continue to Dashboard
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Footer Text */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] z-10"
      >
        Encrypted Academic Node v2.04
      </motion.p>
    </div>
  );
};

export default Onboarding;