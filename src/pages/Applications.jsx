import { useApplications } from '../context/ApplicationContext';
import { Link } from 'react-router-dom';
import { Pencil, Trash2, Bookmark, DollarSign } from 'lucide-react';
import { useState } from 'react';

export default function Applications() {
  const { applications, deleteApplication, toggleBookmark } = useApplications();
  const [activeTab, setActiveTab] = useState('All');

  const filtered = applications.filter(app => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Bookmarked') return app.bookmarked;
    return app.status === activeTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Your Applications</h1>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {['All', 'Applied', 'Interviewing', 'Offer', 'Bookmarked'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-[10px] font-bold uppercase text-gray-400 tracking-widest">
            <tr>
              <th className="px-8 py-5">Company & Role</th>
              <th className="px-8 py-5">Platform</th>
              <th className="px-8 py-5 text-center">Salary</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(app => (
              <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-5">
                  <p className="font-bold text-gray-900">{app.company}</p>
                  <p className="text-xs text-gray-500 font-medium">{app.role} • {app.location}</p>
                </td>
                <td className="px-8 py-5">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
                    {app.platform}
                  </span>
                </td>
                <td className="px-8 py-5 text-center">
                  <p className="text-sm font-bold text-gray-700">
                    {app.salary ? `$${Number(app.salary).toLocaleString()}` : '—'}
                  </p>
                </td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase ${
                    app.status === 'Offer' ? 'bg-emerald-50 text-emerald-600' :
                    app.status === 'Rejected' ? 'bg-rose-50 text-rose-600' :
                    app.status === 'Interviewing' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-8 py-5">
                  {/* ACTIONS AREA: Now always visible and icons are size 20 */}
                  <div className="flex items-center justify-end gap-3">
                    <button 
                      onClick={() => toggleBookmark(app.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        app.bookmarked ? 'text-amber-500 bg-amber-50' : 'text-gray-400 hover:bg-gray-100'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark size={20} fill={app.bookmarked ? "currentColor" : "none"} />
                    </button>
                    
                    <Link 
                      to={`/edit-job/${app.id}`} 
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit Application"
                    >
                      <Pencil size={20} />
                    </Link>

                    <button 
                      onClick={() => deleteApplication(app.id)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-20 text-center text-gray-400 font-medium italic">
            No applications found in this category.
          </div>
        )}
      </div>
    </div>
  );
}