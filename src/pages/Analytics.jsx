import React from 'react';
import { useApplications } from '../context/ApplicationContext';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';

export default function Analytics() {
  const { applications } = useApplications();

  // 1. Prepare data for the Pie Chart (Status Distribution)
  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status]
  }));

  // 2. Prepare data for the Bar Chart (Salary Comparison)
  // We only show jobs that have a salary entered
  const salaryData = applications
    .filter(app => app.salary && !isNaN(app.salary))
    .map(app => ({
      name: app.company,
      salary: Number(app.salary)
    }))
    .slice(0, 5); // Show top 5 for clarity

  // Colors for the charts
  const COLORS = ['#3B82F6', '#EAB308', '#22C55E', '#EF4444', '#8B5CF6'];

  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <p className="text-xl font-medium">No data available yet.</p>
        <p>Add some applications to see your analytics!</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Job Search Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Pie Chart Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Application Pipeline</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Salary Comparison (Top 5)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f9fafb'}} />
                <Bar dataKey="salary" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Stats Summary Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b font-semibold">Quick Summary</div>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          <div className="p-4 text-center">
            <p className="text-sm text-gray-500">Conversion Rate</p>
            <p className="text-xl font-bold">
              {applications.length > 0 
                ? ((statusCounts['Offer'] || 0) / applications.length * 100).toFixed(1) 
                : 0}%
            </p>
          </div>
          {/* Add more summary items as needed */}
        </div>
      </div>
    </div>
  );
}