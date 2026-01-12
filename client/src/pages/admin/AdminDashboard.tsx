import { useState } from 'react';
import { ShieldCheck, Terminal, Lock, Zap } from 'lucide-react';

const AdminDashboard = () => {
  // Mock data for Environment Configs and Health Monitoring 
  const [sysMetrics] = useState({
    apiStatus: 'Operational',
    dbLatency: '12ms',
    activeSessions: 42,
    rateLimit: '1000 req/min'
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="flex justify-between items-center mb-10 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-mono font-bold text-red-500 flex items-center gap-3">
            <Lock /> SYSTEM ADMIN CONSOLE
          </h1>
          <p className="text-slate-500 font-mono mt-1">Institutional Infrastructure Ops Mode</p>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-2 bg-green-900/30 text-green-400 px-4 py-1 rounded-full text-xs font-mono border border-green-800">
            <Zap size={14} /> SYSTEM LIVE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {/* Health Monitoring Modules */}
        <div className="bg-slate-900 p-5 rounded border border-slate-800">
          <p className="text-slate-500 text-xs font-mono mb-2 uppercase">API Gateway</p>
          <h3 className="text-xl font-bold text-green-400">{sysMetrics.apiStatus}</h3>
        </div>
        <div className="bg-slate-900 p-5 rounded border border-slate-800">
          <p className="text-slate-500 text-xs font-mono mb-2 uppercase">DB Latency</p>
          <h3 className="text-xl font-bold text-blue-400">{sysMetrics.dbLatency}</h3>
        </div>
        <div className="bg-slate-900 p-5 rounded border border-slate-800">
          <p className="text-slate-500 text-xs font-mono mb-2 uppercase">Active Connections</p>
          <h3 className="text-xl font-bold text-purple-400">{sysMetrics.activeSessions}</h3>
        </div>
        <div className="bg-slate-900 p-5 rounded border border-slate-800">
          <p className="text-slate-500 text-xs font-mono mb-2 uppercase">Rate Limiting </p>
          <h3 className="text-xl font-bold text-orange-400">{sysMetrics.rateLimit}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Environment Configs */}
        <div className="bg-slate-900 p-6 rounded border border-slate-800">
          <h2 className="text-lg font-mono font-bold mb-4 flex items-center gap-2 text-slate-300">
            <Terminal size={18} /> ENVIRONMENT_CONFIG
          </h2>
          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">MERN_STACK_VERSION</span>
              <span className="text-blue-400">2.0.4-stable</span>
            </div>
            <div className="flex justify-between p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">FEATURE_FLAG_WAITLIST </span>
              <span className="text-green-500">ENABLED</span>
            </div>
            <div className="flex justify-between p-3 bg-slate-950 rounded border border-slate-800">
              <span className="text-slate-500">AUDIT_RETENTION_POLICY</span>
              <span className="text-orange-400">90_DAYS</span>
            </div>
          </div>
        </div>

        {/* Security / Integrity Status  */}
        <div className="bg-slate-900 p-6 rounded border border-slate-800">
          <h2 className="text-lg font-mono font-bold mb-4 flex items-center gap-2 text-slate-300">
            <ShieldCheck size={18} /> PLATFORM_INTEGRITY
          </h2>
          <div className="p-4 bg-red-950/20 border border-red-900/50 rounded-lg">
            <p className="text-red-400 text-xs leading-relaxed">
              NOTICE: This role is restricted from accessing student records, instructor details, or academic policy 
              as per Role-Based Access Control (RBAC) boundaries. Academic data management is reserved for 
              College Authority and Academic Staff.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
