import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api/axios';
import { 
  ChevronLeft, 
  Play, 
  CheckCircle, 
  Sparkles, 
  Loader2, 
  BookOpen, 
  BarChart, 
  ShieldCheck 
} from 'lucide-react';

const CoursePlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(`/courses/content/${id}`);
        setCourse(data);
      } catch (err) {
        alert("Access Denied: You must be enrolled to view this content.");
        navigate('/student/catalog');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [id, navigate]);

  const handleProgress = async () => {
    try {
      await API.post('/progress/complete-video', { courseId: id });
      setIsCompleted(true);
      // Optional: Add a confetti trigger here in a real app
    } catch (err) {
      console.error("Failed to save progress");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fafafa] font-mono text-indigo-600">
      <Loader2 className="animate-spin mb-4" size={40} />
      <span className="tracking-[0.3em] font-black uppercase text-xs">Loading_Content_Stream</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-10 font-sans relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none -z-10" />
      <div className="fixed -top-20 -right-20 w-96 h-96 bg-blue-100/40 rounded-full blur-[100px] pointer-events-none -z-10" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        {/* Navigation Header */}
        <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-500 font-medium hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm hover:shadow-md"
          >
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform"/> 
            Back to Catalog
          </button>
          <div className="h-6 w-[1px] bg-slate-200 mx-2" />
          <span className="text-xs font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-lg">
            {course.code}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Video Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <div className="relative group rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] bg-black border-4 border-white ring-1 ring-slate-100">
              <div className="aspect-video">
                <video 
                  src={course.videoUrl} 
                  controls 
                  className="w-full h-full object-cover"
                  onEnded={handleProgress}
                />
              </div>
            </div>
            
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight mb-2">
                {course.title}
              </h1>
              <p className="text-slate-500 font-medium flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                Verified Institutional Content
              </p>
            </div>
          </motion.div>

          {/* Sidebar: AI & Progress */}
          <motion.div variants={itemVariants} className="space-y-6">
            
            {/* AI Analysis Card */}
            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Sparkles size={100} />
              </div>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">AI Content Insight</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mistral-7B Engine</p>
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Complexity Level</span>
                    <BarChart size={16} className="text-indigo-400"/>
                  </div>
                  <p className="text-xl font-black text-slate-800">{course.ai_metadata?.difficulty || 'General'}</p>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <BookOpen size={14}/> Key Concepts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {course.ai_metadata?.key_concepts.map((concept: string, i: number) => (
                      <span 
                        key={i} 
                        className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 shadow-sm"
                      >
                        #{concept}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Status Card */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={isCompleted ? 'completed' : 'pending'}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-6 rounded-[2rem] border relative overflow-hidden transition-colors duration-500 ${
                  isCompleted 
                    ? 'bg-gradient-to-br from-emerald-500 to-teal-600 border-transparent text-white shadow-lg shadow-emerald-500/30' 
                    : 'bg-white border-slate-200 text-slate-900 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-4 relative z-10">
                   <div>
                     <p className={`text-[10px] font-black uppercase tracking-widest ${isCompleted ? 'text-emerald-100' : 'text-slate-400'}`}>
                       Status
                     </p>
                     <h3 className="text-lg font-bold">
                       {isCompleted ? 'Academic Milestone' : 'In Progress'}
                     </h3>
                   </div>
                   <div className={`p-3 rounded-full ${isCompleted ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                     {isCompleted ? <CheckCircle size={24}/> : <Play size={24}/>}
                   </div>
                </div>
                
                <p className={`text-sm font-medium relative z-10 ${isCompleted ? 'text-emerald-50' : 'text-slate-500'}`}>
                  {isCompleted 
                    ? "Congratulations! Your progress has been synced with the central database." 
                    : "Watch the complete video lecture to record your attendance."}
                </p>

                {/* Decorative background for completed state */}
                {isCompleted && (
                  <div className="absolute -bottom-4 -right-4 opacity-10">
                    <ShieldCheck size={120} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default CoursePlayer;
