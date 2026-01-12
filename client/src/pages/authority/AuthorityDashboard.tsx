import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Activity, AlertOctagon, Layers, ArrowUpRight, Loader2 } from 'lucide-react';

const AuthorityDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/authority/stats');
        setStats(data);
      } catch (err) {
        console.error("Dashboard sync failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Loader2 className="animate-spin text-indigo-600" size={48} />
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Institutional Health Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-indigo-600">
          <Activity className="text-indigo-600 mb-2" size={24}/>
          <p className="text-xs font-bold text-gray-400 uppercase">System Load</p>
          <h3 className="text-2xl font-bold">{(stats?.totalEnrollments > 100) ? 'High' : 'Stable'}</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-orange-500">
          <AlertOctagon className="text-orange-500 mb-2" size={24}/>
          <p className="text-xs font-bold text-gray-400 uppercase">Bottlenecks</p>
          <h3 className="text-2xl font-bold">{stats?.bottlenecks || 0} Courses Full</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-green-500">
          <Layers className="text-green-500 mb-2" size={24}/>
          <p className="text-xs font-bold text-gray-400 uppercase">Total Enrollments</p>
          <h3 className="text-2xl font-bold">{stats?.totalEnrollments || 0}</h3>
        </div>
      </div>

      <div className={`${stats?.policy?.isRegistrationOpen ? 'bg-indigo-900' : 'bg-gray-800'} text-white p-8 rounded-3xl shadow-lg flex justify-between items-center transition-colors`}>
        <div>
          <h2 className="text-2xl font-bold mb-2">
            Registration is {stats?.policy?.isRegistrationOpen ? 'LIVE' : 'CLOSED'}
          </h2>
          <p className="text-indigo-200">Current Phase: {stats?.policy?.phase}</p>
        </div>
        <button className="bg-white text-indigo-900 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition shadow-md">
          View Detailed Analytics <ArrowUpRight size={18}/>
        </button>
      </div>
    </div>
  );
};

export default AuthorityDashboard;