import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useApplications } from '../context/ApplicationContext';
import { Briefcase, Loader2, Plus, X, Search, AlertCircle } from 'lucide-react';

export default function JobDiscovery() {
  const { addApplication } = useApplications();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // --- 1. DEBOUNCE LOGIC ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400); // Slightly faster response
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // --- 2. API DATA MAPPING (Reusable function) ---
  const mapApiData = (products) => {
    return products.map(p => ({
      id: p.id,
      title: p.title.includes("Developer") ? p.title : `${p.title} Developer`,
      company: p.brand || "TechCorp",
      salary: Math.floor(p.price * 125), // Adjusted multiplier for better numbers
      description: p.description
    }));
  };

  // --- 3. FETCH LOGIC WITH FALLBACK ---
  const getJobs = useCallback(async (query) => {
    setLoading(true);
    try {
      let url = 'https://dummyjson.com/products?limit=15'; // Default URL
      
      if (query) {
        url = `https://dummyjson.com/products/search?q=${query}`;
      }

      const res = await axios.get(url);
      
      // If search has no results, fall back to the main list
      if (res.data.products.length === 0 && query !== "") {
        const fallback = await axios.get('https://dummyjson.com/products?limit=15');
        setJobs(mapApiData(fallback.data.products));
      } else {
        setJobs(mapApiData(res.data.products));
      }
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getJobs(debouncedSearch);
  }, [debouncedSearch, getJobs]);

  const handleAddJob = (job) => {
    addApplication({
      company: job.company,
      role: job.title,
      location: 'Remote',
      platform: 'Discovery API',
      status: 'Applied',
      salary: job.salary,
      appliedDate: new Date().toISOString().split('T')[0],
      notes: 'Imported via Discovery Tool.'
    });
    setSelectedJob(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Discovery</h1>
          <p className="text-gray-500 mt-1">Live scan of available opportunities.</p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search roles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
          />
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-[40vh]">
          <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Refreshing Pipeline...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jobs.map(job => (
            <div key={job.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6"><Briefcase size={24}/></div>
              <h3 className="font-bold text-xl mb-1 truncate">{job.title}</h3>
              <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-6">{job.company}</p>
              <button 
                onClick={() => setSelectedJob(job)}
                className="w-full py-3 bg-gray-50 hover:bg-blue-600 hover:text-white text-gray-500 font-bold rounded-xl transition-all"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal remains the same as previous version */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white p-10 rounded-[40px] max-w-md w-full relative shadow-2xl scale-in-center">
            <button onClick={() => setSelectedJob(null)} className="absolute top-8 right-8 text-gray-300 hover:text-gray-600"><X size={24}/></button>
            <h2 className="text-2xl font-bold mb-2">{selectedJob.title}</h2>
            <p className="text-blue-600 font-bold mb-6">{selectedJob.company}</p>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">{selectedJob.description}</p>
            <div className="bg-blue-50 p-6 rounded-2xl mb-8 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold text-blue-400 uppercase">Est. Salary</p>
                <p className="text-xl font-bold text-blue-700">${selectedJob.salary.toLocaleString()}</p>
              </div>
              <Briefcase className="text-blue-200" size={32} />
            </div>
            <button 
              onClick={() => handleAddJob(selectedJob)}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-blue-100 active:scale-95 transition-transform"
            >
              Add to Tracker
            </button>
          </div>
        </div>
      )}
    </div>
  );
}