import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { 
  FileText, 
  User, 
  Clock, 
  X, 
  Info, 
  Database, 
  ShieldCheck, 
  Globe 
} from 'lucide-react';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState<any>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await API.get('/authority/logs');
        setLogs(data);
      } catch (err) { 
        console.error("Log fetch failed"); 
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen relative">
      <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <FileText className="text-indigo-600" /> Institutional Audit Logs
      </h1>
      <p className="text-gray-600 mb-8 font-medium italic underline decoration-indigo-200">
        Traceability Ledger: Monitoring system-wide actions for institutional integrity.
      </p>

      {/* Log List */}
      <div className="space-y-3">
        {logs.map((log: any) => (
          <div 
            key={log._id} 
            onClick={() => setSelectedLog(log)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-6">
              <div className="text-[10px] font-black text-gray-400 flex flex-col items-center border-r border-gray-100 pr-6 uppercase tracking-tighter">
                <Clock size={14} className="mb-1" />
                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div>
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md tracking-widest ${
                  log.action.includes('FAILURE') ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'
                }`}>
                  {log.action.replace(/_/g, ' ')}
                </span>
                <p className="text-sm font-bold mt-2 text-gray-800">
                  {log.performedBy?.name} <span className="text-gray-400 font-medium ml-2">— {log.performedBy?.role}</span>
                </p>
              </div>
            </div>
            <div className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs flex items-center gap-1">
              View Details <Info size={14} />
            </div>
          </div>
        ))}
      </div>

      {/* DETAILED LOG CARD (MODAL OVERLAY) */}
      {selectedLog && (
        <div className="fixed inset-0 bg-indigo-900/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-indigo-100 overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShieldCheck size={24} />
                <div>
                  <h2 className="font-black uppercase tracking-widest text-sm">Security Event Detail</h2>
                  <p className="text-xs text-indigo-100 opacity-80">Ref: {selectedLog._id}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedLog(null)}
                className="p-2 hover:bg-indigo-500 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              {/* Top Meta Info */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Action Type</p>
                  <p className="font-bold text-indigo-700">{selectedLog.action.replace(/_/g, ' ')}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Execution Time</p>
                  <p className="font-bold text-gray-800">{new Date(selectedLog.timestamp).toLocaleString()}</p>
                </div>
              </div>

              {/* Actor Details */}
              <div className="mb-8">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <User size={14} /> The Responsible Actor
                </h3>
                <div className="flex items-center gap-4 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                  <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    {selectedLog.performedBy?.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-gray-900">{selectedLog.performedBy?.name}</p>
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-tighter">{selectedLog.performedBy?.role}</p>
                  </div>
                </div>
              </div>

              {/* Contextual Data (What Changed) */}
              <div className="mb-8">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Database size={14} /> Data Payload & Metadata
                </h3>
                <div className="bg-gray-900 rounded-2xl p-6 font-mono text-xs text-green-400 overflow-auto max-h-48 custom-scrollbar shadow-inner">
                  <pre>{JSON.stringify(selectedLog.details || "No additional metadata found for this event", null, 2)}</pre>
                </div>
              </div>

              {/* Infrastructure Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
                  <Globe size={14} />
                  Origin: {selectedLog.ipAddress || 'Internal System Event'}
                </div>
                <div className="text-[10px] font-black text-gray-300 uppercase italic">
                  Academic Governance Platform v1.0
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditLogs;