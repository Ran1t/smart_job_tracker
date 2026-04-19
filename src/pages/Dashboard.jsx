import { useApplications } from '../context/ApplicationContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { applications } = useApplications();

  const stats = [
    { label: 'TOTAL', count: applications.length, color: 'bg-blue-600' },
    { label: 'INTERVIEWS', count: applications.filter(a => a.status === 'Interviewing').length, color: 'bg-amber-500' },
    { label: 'OFFERS', count: applications.filter(a => a.status === 'Offer').length, color: 'bg-emerald-500' },
    { label: 'REJECTED', count: applications.filter(a => a.status === 'Rejected').length, color: 'bg-rose-500' },
  ];

  const recentApplications = applications.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-8 pb-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Ranit</h1>
        <p className="text-gray-500 mt-1 font-medium">Here is what is happening with your job search today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div 
            key={stat.label} 
            className={`${stat.color} p-5 rounded-3xl text-white flex flex-col items-center justify-center h-32 shadow-md transition-all hover:shadow-lg`}
          >
            <span className="text-[10px] font-bold tracking-widest opacity-90 mb-1 uppercase">
              {stat.label}
            </span>
            <h2 className="text-4xl font-bold leading-tight">
              {stat.count}
            </h2>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-4xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-lg text-gray-900">Recent Applications</h2>
          <Link to="/applications" className="text-blue-600 font-bold text-sm hover:underline">
            View All
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-blue-50/50">
              <tr>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-blue-600 tracking-widest">Company</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-blue-600 tracking-widest">Role</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-blue-600 tracking-widest text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentApplications.map(app => (
                <tr key={app.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-4 font-bold text-gray-900">{app.company}</td>
                  <td className="px-8 py-4 text-gray-500 font-medium text-sm">{app.role}</td>
                  <td className="px-8 py-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                      app.status === 'Offer' ? 'bg-emerald-50 text-emerald-600' :
                      app.status === 'Rejected' ? 'bg-rose-50 text-rose-600' :
                      app.status === 'Interviewing' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentApplications.length === 0 && (
                <tr>
                  <td colSpan="3" className="p-12 text-center text-gray-400 font-medium italic text-sm">
                    No applications yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}