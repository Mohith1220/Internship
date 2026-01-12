import { Terminal, Save } from 'lucide-react';

const EnvConfig = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-mono font-bold text-orange-500 flex items-center gap-2">
          <Terminal /> SYSTEM_VARIABLES_CONFIG
        </h1>
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded font-mono text-sm flex items-center gap-2">
          <Save size={16} /> COMMIT_CHANGES
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left font-mono text-sm">
          <thead className="bg-slate-800 text-slate-400">
            <tr>
              <th className="p-4">VARIABLE_KEY</th>
              <th className="p-4">VALUE</th>
              <th className="p-4">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            <tr className="hover:bg-slate-800/50">
              <td className="p-4 text-blue-400">ENABLE_WAITLIST_AUTO_PROMOTION</td>
              <td className="p-4">true</td>
              <td className="p-4 text-green-500">ACTIVE</td>
            </tr>
            <tr className="hover:bg-slate-800/50">
              <td className="p-4 text-blue-400">MAX_API_REQUESTS_PER_MINUTE</td>
              <td className="p-4">1000</td>
              <td className="p-4 text-green-500">ACTIVE</td>
            </tr>
            <tr className="hover:bg-slate-800/50">
              <td className="p-4 text-blue-400">MAINTENANCE_MODE</td>
              <td className="p-4">false</td>
              <td className="p-4 text-slate-500">INACTIVE</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnvConfig;