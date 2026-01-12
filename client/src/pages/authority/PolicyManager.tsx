import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { 
  Settings, 
  Save, 
  Info, 
  Zap, 
  Globe, 
  Clock,
  ArrowRight
} from 'lucide-react';

const PolicyManager = () => {
  const [policy, setPolicy] = useState({
    phase: 'Planned',
    maxCreditsPerStudent: 18,
    isRegistrationOpen: false,
    semesterName: 'Fall 2025'
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        const { data } = await API.get('/authority/policy');
        if (data.policy) setPolicy(data.policy);
      } catch (err) { 
        console.error("Policy sync failed"); 
      }
    };
    fetchPolicy();
  }, []);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await API.patch('/authority/policy', policy);
      alert("Institutional Mandate Updated: The Policy Engine is now enforcing these new rules across all student interfaces.");
    } catch (err) {
      alert("Critical Error: Failed to broadcast governance policy.");
    } finally { 
      setSaving(false); 
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900 flex items-center gap-3 tracking-tight">
            <Settings className="text-indigo-600" size={36} /> Policy Command Center
          </h1>
          <p className="text-gray-500 mt-2 font-medium max-w-2xl">
            This is the "Brain" of the platform. Changes made here are applied in real-time to the 
            <span className="text-indigo-600 font-bold"> Policy Engine</span>, controlling how thousands of students interact with the registration system.
          </p>
        </div>
        <button 
          onClick={handleUpdate}
          disabled={saving}
          className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all disabled:opacity-50"
        >
          <Save size={20} /> {saving ? 'Broadcasting...' : 'Apply Global Changes'}
        </button>
      </div>

      {/* System Status Banner */}
      <div className={`mb-10 p-6 rounded-3xl border-2 flex items-center justify-between ${policy.isRegistrationOpen ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${policy.isRegistrationOpen ? 'bg-green-500' : 'bg-red-500'} text-white shadow-lg`}>
            <Globe size={24} className={policy.isRegistrationOpen ? 'animate-pulse' : ''} />
          </div>
          <div>
            <h2 className={`text-xl font-bold ${policy.isRegistrationOpen ? 'text-green-900' : 'text-red-900'}`}>
              System Status: {policy.isRegistrationOpen ? 'LIVE & ENROLLING' : 'MAINTENANCE / CLOSED'}
            </h2>
            <p className="text-sm font-medium opacity-75">
              {policy.isRegistrationOpen 
                ? 'Students can currently access the catalog and attempt registration.' 
                : 'Registration buttons are disabled for all students across the platform.'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
            <span className="px-4 py-1 bg-white rounded-full text-xs font-bold border uppercase tracking-widest shadow-sm">
                Phase: {policy.phase}
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Step 1: Active Phase Control */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg">1</div>
              <h3 className="text-xl font-bold text-gray-800">Set Registration Phase</h3>
            </div>
            
            <p className="text-sm text-gray-500 mb-6 bg-gray-50 p-4 rounded-xl border-l-4 border-indigo-400">
              Phases dictate the logic of the semester. Switching to <strong>Add-Drop</strong> allows students to modify existing schedules, while <strong>Phase 1</strong> often prioritizes specific cohorts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Planned', 'Phase 1', 'Phase 2', 'Add-Drop', 'Closed'].map((ph) => (
                <button
                  key={ph}
                  onClick={() => setPolicy({...policy, phase: ph})}
                  className={`p-4 rounded-2xl border-2 text-left transition-all flex justify-between items-center ${policy.phase === ph ? 'border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-50' : 'border-gray-100 hover:border-indigo-200'}`}
                >
                  <span className={`font-bold ${policy.phase === ph ? 'text-indigo-700' : 'text-gray-600'}`}>{ph}</span>
                  {policy.phase === ph && <ArrowRight size={18} className="text-indigo-600" />}
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Global Toggle */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
             <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg">2</div>
              <h3 className="text-xl font-bold text-gray-800">Master Enrollment Toggle</h3>
            </div>
            
            <div 
              onClick={() => setPolicy({...policy, isRegistrationOpen: !policy.isRegistrationOpen})}
              className={`cursor-pointer p-8 rounded-3xl border-2 transition-all flex items-center justify-between ${policy.isRegistrationOpen ? 'border-green-500 bg-green-50/30' : 'border-gray-200 bg-gray-50'}`}
            >
              <div className="flex items-center gap-6">
                <div className={`w-16 h-8 rounded-full relative transition-colors ${policy.isRegistrationOpen ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${policy.isRegistrationOpen ? 'left-9' : 'left-1'}`}></div>
                </div>
                <div>
                    <p className="font-black text-gray-800 uppercase tracking-tight text-lg">Open Portal to Students</p>
                    <p className="text-sm text-gray-500">Enable/Disable the 'Enroll' button globally.</p>
                </div>
              </div>
              <Zap className={policy.isRegistrationOpen ? 'text-green-500 fill-green-500' : 'text-gray-300'} />
            </div>
          </section>
        </div>

        {/* Step 3: Hard Constraints */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full">
             <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center font-bold text-lg">3</div>
              <h3 className="text-xl font-bold text-gray-800">Institutional Guards</h3>
            </div>

            <div className="space-y-8">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                <label className="flex items-center gap-2 text-sm font-black text-gray-700 uppercase tracking-widest mb-4">
                  <Clock size={16} /> Credit Ceiling
                </label>
                <input 
                  type="number" 
                  className="w-full p-4 bg-white border-2 border-gray-100 rounded-xl text-2xl font-black text-indigo-600 focus:border-indigo-500 outline-none"
                  value={policy.maxCreditsPerStudent}
                  onChange={(e) => setPolicy({...policy, maxCreditsPerStudent: Number(e.target.value)})}
                />
                <p className="text-xs text-gray-400 mt-4 leading-relaxed font-medium">
                  The <span className="text-indigo-600 font-bold">Policy Engine</span> will automatically block any enrollment that pushes a student above this limit.
                </p>
              </div>

              <div className="p-6 bg-indigo-900 text-indigo-100 rounded-2xl shadow-xl">
                 <div className="flex items-center gap-2 mb-4">
                    <Info size={18} />
                    <span className="font-bold uppercase text-[10px] tracking-widest">Authority Tip</span>
                 </div>
                 <p className="text-xs leading-relaxed opacity-80">
                   Always check the <strong>System Load</strong> on the dashboard before opening registration to ensure the database can handle the traffic of the chosen phase.
                 </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PolicyManager;