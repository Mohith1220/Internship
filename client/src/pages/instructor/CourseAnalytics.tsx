import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { TrendingUp, UserMinus, CheckCircle, BarChart3, Loader2, Info } from 'lucide-react';

const CourseAnalytics = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await API.get('/instructor/analytics-stats');
        setData(res.data);
      } catch (err) {
        console.error("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Loader2 className="animate-spin text-indigo-600" size={40} />
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Institutional Analytics</h1>
        <p className="text-gray-500 font-medium">Department: <span className="text-indigo-600 font-bold">{user.department}</span> • Real-time Demand Engine</p>
      </div>
      
      {/* Visual Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <AnalyticsCard 
          icon={<TrendingUp className="text-blue-600" />} 
          label="Demand Curve" 
          value={data.demandCurve} 
          desc="Ratio of waitlist requests to available seats"
        />
        <AnalyticsCard 
          icon={<UserMinus className="text-red-600" />} 
          label="Drop Rate" 
          value={data.dropRate} 
          desc="Students who opted out of department courses"
        />
        <AnalyticsCard 
          icon={<CheckCircle className="text-emerald-600" />} 
          label="Seat Utilization" 
          value={data.utilization} 
          desc="Total institutional capacity currently occupied"
        />
      </div>

      {/* Enrollment Velocity Visualization */}
      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
              <BarChart3 className="text-indigo-600" /> ENROLLMENT_VELOCITY
            </h3>
            <p className="text-sm text-gray-400 font-medium">New registrations across all department courses (Last 7 Days)</p>
          </div>
        </div>

        <div className="flex items-end gap-3 h-64 border-b border-gray-100 pb-2">
          {data.velocityData.length > 0 ? data.velocityData.map((day: any) => (
            <div key={day._id} className="flex-1 flex flex-col items-center gap-2 group">
              <div 
                className="w-full bg-indigo-100 group-hover:bg-indigo-600 transition-all rounded-t-xl relative"
                style={{ height: `${(day.count / Math.max(...data.velocityData.map((d:any) => d.count))) * 100}%` }}
              >
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {day.count}
                </span>
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                {new Date(day._id).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            </div>
          )) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 italic text-sm">
              Insufficient data for velocity rendering
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4 p-6 bg-indigo-900 rounded-3xl text-white">
        <Info className="text-indigo-300" />
        <p className="text-sm font-medium">
          These analytics are isolated to the <span className="font-black underline">{user.department}</span> department to maintain institutional data privacy.
        </p>
      </div>
    </div>
  );
};

const AnalyticsCard = ({ icon, label, value, desc }: any) => (
  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:border-indigo-200 transition-all">
    <div className="p-4 bg-gray-50 rounded-2xl w-fit mb-6">{icon}</div>
    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-3xl font-black text-gray-900 mb-2">{value}</h3>
    <p className="text-xs text-gray-400 font-medium leading-relaxed">{desc}</p>
  </div>
);

export default CourseAnalytics;