import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api/axios';
import { 
  CheckCircle, 
  Clock, 
  Trash2, 
  BookOpen, 
  Loader2, 
  Sparkles, 
  ChevronRight,
  ShieldCheck,
  Calendar
} from 'lucide-react';

// Fixed TypeScript Error: Added proper Interface
interface Enrollment {
  _id: string;
  status: 'Enrolled' | 'Waitlisted' | 'Dropped';
  course: {
    _id: string;
    title: string;
    code: string;
    credits: number;
    instructor?: { name: string };
  };
  enrolledAt: string;
}

const MyEnrollments = () => {
  // Fixed state initialization with Interface
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/enrollments/my-enrollments');
      setEnrollments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Enrollment retrieval failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fafafa] font-mono text-indigo-600">
      <Loader2 className="animate-spin mb-4" size={40} />
      <span className="tracking-[0.3em] font-black uppercase text-xs">Accessing_Academic_Records</span>
    </div>
  );

  return (
    <div className="p-8 bg-[#fafafa] min-h-screen font-sans">
      {/* Header Section */}
      <motion.header 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} className="text-indigo-600" />
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Student Portal</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">My Enrollments</h1>
          <p className="text-slate-500 mt-2 font-medium">Manage your active course load and registration status.</p>
        </div>

        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Units</p>
            <p className="text-xl font-black text-indigo-600">
              {enrollments.filter(e => e.status === 'Enrolled').length} Courses
            </p>
          </div>
          <div className="h-8 w-[1px] bg-slate-100" />
          <ShieldCheck className="text-indigo-600" size={24} />
        </div>
      </motion.header>

      {/* Main Content Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {enrollments.length > 0 ? enrollments.map((enr) => (
            <motion.div 
              key={enr._id} 
              variants={cardVariants}
              layout
              whileHover={{ scale: 1.005, translateY: -2 }}
              className="bg-white/80 backdrop-blur-md p-6 rounded-[1.75rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row justify-between items-center group transition-all hover:shadow-indigo-500/10 hover:border-indigo-100"
            >
              <div className="flex flex-col md:flex-row gap-6 items-center w-full">
                {/* Status Icon */}
                <div className={`p-4 rounded-2xl shadow-inner ${
                  enr.status === 'Enrolled' 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'bg-amber-50 text-amber-600'
                }`}>
                  {enr.status === 'Enrolled' ? <CheckCircle size={28} /> : <Clock size={28} />}
                </div>

                {/* Course Details */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 mb-1">
                    <span className="text-[10px] font-black px-2 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-tighter">
                      {enr.course?.code}
                    </span>
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {enr.course?.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-4 text-xs font-medium text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Calendar size={12}/> Joined {new Date(enr.enrolledAt).toLocaleDateString()}</span>
                    <span className="w-1 h-1 bg-slate-200 rounded-full" />
                    <span>{enr.course?.credits} Credits</span>
                  </div>
                </div>
              </div>
              
              {/* Actions Section */}
              <div className="flex items-center gap-4 mt-6 md:mt-0 w-full md:w-auto">
                <div className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border ${
                  enr.status === 'Enrolled' 
                  ? 'bg-emerald-50/50 border-emerald-100 text-emerald-700' 
                  : 'bg-amber-50/50 border-amber-100 text-amber-700'
                }`}>
                  {enr.status}
                </div>
                
                <button className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-90">
                  <Trash2 size={20} />
                </button>
                
                <div className="p-2 text-slate-200 group-hover:text-indigo-300 transition-colors">
                  <ChevronRight size={24} />
                </div>
              </div>
            </motion.div>
          )) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-32 bg-white/50 rounded-[2.5rem] border-2 border-dashed border-slate-200"
            >
              <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-slate-300" size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No active records found</h3>
              <p className="text-slate-500 font-medium mb-8">You haven't initiated any course enrollments for this session.</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 flex items-center gap-2 mx-auto"
              >
                Browse Catalog <ChevronRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Background Decorative Blur */}
      <div className="fixed top-0 right-0 -z-10 w-96 h-96 bg-indigo-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-64 h-64 bg-blue-50 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default MyEnrollments;