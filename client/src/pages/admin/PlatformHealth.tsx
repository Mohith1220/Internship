import { Activity, Server } from 'lucide-react';

const PlatformHealth = () => {
  const services = [
    { name: 'Node.js API Server', status: 'Healthy', uptime: '14d 6h', load: '12%' },
    { name: 'MongoDB Cluster', status: 'Healthy', uptime: '30d 2h', load: '5%' },
    { name: 'Redis Cache', status: 'Warning', uptime: '2h 15m', load: '88%' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <h1 className="text-2xl font-mono font-bold text-blue-500 mb-8 flex items-center gap-2">
        <Activity /> SERVICE_HEALTH_MONITOR
      </h1>

      <div className="grid grid-cols-1 gap-4">
        {services.map((service) => (
          <div key={service.name} className="bg-slate-900 border border-slate-800 p-6 rounded flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded ${service.status === 'Healthy' ? 'bg-green-900/20 text-green-500' : 'bg-yellow-900/20 text-yellow-500'}`}>
                <Server size={24} />
              </div>
              <div>
                <h3 className="font-mono font-bold">{service.name}</h3>
                <p className="text-xs text-slate-500">Uptime: {service.uptime}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-xs font-mono px-2 py-1 rounded border ${service.status === 'Healthy' ? 'border-green-800 text-green-500' : 'border-yellow-800 text-yellow-500'}`}>
                {service.status.toUpperCase()}
              </span>
              <p className="text-xs text-slate-500 mt-2 font-mono">CPU_LOAD: {service.load}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlatformHealth;