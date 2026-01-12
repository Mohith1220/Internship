import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LogOut, 
  Hash, 
  GraduationCap, 
  Loader2, 
  Library, 
  ShieldCheck, 
  Mail, 
  Fingerprint,
  Zap} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const StudentProfile = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [academicStats, setAcademicStats] = useState({ credits: 0, courses: 0 });

  useEffect(() => {
    const fetchFullProfile = async () => {
      try {
        setLoading(true);
        const [profileRes, enrollmentsRes] = await Promise.all([
          API.get('/auth/profile'),
          API.get('/enrollments/my-enrollments')
        ]);

        setStudentData(profileRes.data);
        
        const activeEnrollments = enrollmentsRes.data.filter((e: any) => e.status === 'Enrolled');
        const totalCredits = activeEnrollments.reduce((sum: number, e: any) => sum + (e.course?.credits || 0), 0);
        
        setAcademicStats({
          credits: totalCredits,
          courses: activeEnrollments.length
        });

        localStorage.setItem('user', JSON.stringify(profileRes.data));
      } catch (err) {
        console.error("Profile sync failed");
      } finally {
        setLoading(false);
      }
    };

    fetchFullProfile();
  }, []);

  const handleSignout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fafafa] font-mono text-indigo-600">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      >
        <Loader2 size={40} />
      </motion.div>
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 tracking-[0.3em] font-black uppercase text-xs"
      >
        Synchronizing_Neural_Identity
      </motion.span>
    </div>
  );

  const isCSE = studentData?.department === 'CSE';

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 bg-[#fafafa] min-h-screen font-sans relative overflow-hidden"
    >
      {/* Background Decorative Blurs */}
      <div className="fixed top-0 right-0 -z-10 w-96 h-96 bg-indigo-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-64 h-64 bg-blue-50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)] border border-white overflow-hidden relative"
        >
          {/* Dynamic Header with Animated Particles */}
          <div className={`h-48 relative overflow-hidden bg-gradient-to-r ${isCSE ? 'from-indigo-600 via-blue-600 to-indigo-700' : 'from-emerald-600 via-teal-600 to-emerald-700'}`}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
            <motion.div 
              animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
              transition={{ duration: 20, repeat: Infinity }}
              className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" 
            />
          </div>
          
          <div className="px-6 md:px-12 pb-12">
            <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end -mt-16 mb-8 gap-6">
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="p-2 bg-white rounded-[2rem] shadow-2xl"
              >
                <div className={`w-32 h-32 rounded-[1.75rem] flex items-center justify-center border-4 border-white font-black text-5xl uppercase shadow-inner ${isCSE ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  {studentData.name?.charAt(0)}
                </div>
              </motion.div>

              <div className="flex gap-3">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignout} 
                  className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100 group"
                >
                  <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" /> 
                  Terminate Session
                </motion.button>
              </div>
            </div>

            <div className="mb-12 text-center md:text-left">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col md:flex-row items-center gap-4 mb-2"
              >
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">{studentData.name}</h1>
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase rounded-full border border-emerald-100 tracking-[0.1em]">
                  <ShieldCheck size={12} />
                  {studentData.isApproved ? 'Identity_Verified' : 'Pending_Review'}
                </div>
              </motion.div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-slate-500 font-medium flex items-center justify-center md:justify-start gap-2"
              >
                <Mail size={16} className="text-slate-400" />
                {studentData.email}
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <ProfileStatCard 
                delay={0.4}
                icon={<GraduationCap className="text-indigo-500" />} 
                label="Primary Department" 
                value={studentData.department || 'Unassigned'} 
              />
              <ProfileStatCard 
                delay={0.5}
                icon={<Library className="text-emerald-500" />} 
                label="Host Institution" 
                value={studentData.collegeName || 'PES'} 
              />
              <ProfileStatCard 
                delay={0.6}
                icon={<Zap className={`text-orange-500 ${academicStats.credits > 15 ? 'animate-pulse' : ''}`} />} 
                label="Credit Load" 
                value={`${academicStats.credits} / 18 Credits`} 
              />
            </div>
            
            {/* High-Fidelity Academic Summary Section */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="p-8 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black flex items-center gap-3 tracking-tight">
                    <Fingerprint className="text-indigo-400" /> 
                    ACADEMIC_META_DATA
                  </h3>
                  <div className="h-[1px] flex-1 bg-slate-800 mx-6" />
                  <span className="text-[10px] font-mono text-slate-500 tracking-[0.2em]">v4.0.1</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  <div className="space-y-6">
                    <div className="group/item">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 group-hover/item:text-indigo-400 transition-colors">Digital Identity (USN)</p>
                      <p className="text-xl font-mono font-bold tracking-tighter bg-slate-800/50 w-fit px-4 py-2 rounded-xl border border-slate-700 group-hover/item:border-indigo-500/50 transition-all">
                        {studentData.details?.usn || 'REQ_AUTH_TOKEN'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Registration Status</p>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
                        <p className="text-lg font-bold">Phase 1: Active Enrollment</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="group/item">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 group-hover/item:text-indigo-400 transition-colors">Validated Units</p>
                      <div className="flex items-end gap-2">
                        <p className="text-3xl font-black leading-none">{academicStats.courses}</p>
                        <p className="text-slate-500 font-bold mb-1 uppercase text-[10px]">Academic Modules</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Access Privilege</p>
                      <div className="flex items-center gap-2 text-indigo-300 font-bold">
                        <Hash size={14} />
                        <p className="uppercase tracking-tight">Level_01_{studentData.role?.replace(' ', '_')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Icon */}
              <div className="absolute -right-8 -bottom-8 text-white/5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                <GraduationCap size={240} />
              </div>
            </motion.div>
          </div>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]"
        >
          Secure Node Connection: {new Date().toLocaleTimeString()}
        </motion.p>
      </div>
    </motion.div>
  );
};

const ProfileStatCard = ({ icon, label, value, delay }: any) => (
  <motion.div 
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay }}
    whileHover={{ y: -5, borderColor: 'rgb(99 102 241 / 0.2)' }}
    className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center text-center transition-all group hover:shadow-xl hover:shadow-indigo-500/5"
  >
    <div className="p-4 bg-slate-50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-indigo-50">
      {icon}
    </div>
    <span className="text-[10px] text-slate-400 uppercase font-black tracking-[0.15em] mb-2">{label}</span>
    <p className="font-black text-slate-800 text-lg tracking-tight">{value}</p>
  </motion.div>
);

export default StudentProfile;