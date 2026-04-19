import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useApplications } from '../context/ApplicationContext';
// 1. IMPORT YUP AND THE RESOLVER
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// 2. DEFINE THE SCHEMA (The "Rules")
const schema = yup.object().shape({
  company: yup.string().required("Company name is required"),
  role: yup.string().required("Job role is required"),
  location: yup.string().required(),
  platform: yup.string().required(),
  status: yup.string().required(),
  salary: yup.number()
    .typeError("Salary must be a number")
    .transform((value, originalValue) => originalValue === "" ? undefined : value)
    .nullable()
    .moreThan(0, "Salary must be greater than 0"),
  appliedDate: yup.date().required("Please select a valid date"),
  notes: yup.string()
});

export default function AddApplication() {
  const { addApplication } = useApplications();
  const navigate = useNavigate();
  
  // 3. ADD THE RESOLVER TO useForm
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema), // Connects Yup to the form
    defaultValues: {
      status: 'Applied',
      location: 'Remote',
      platform: 'LinkedIn',
      appliedDate: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = (data) => {
    // Yup already ensures salary is a number now, but this doesn't hurt
    addApplication(data);
    navigate('/applications');
  };

  return (
    <div className="max-w-2xl mx-auto p-10 bg-white rounded-3xl shadow-sm border border-gray-100 mt-4">
      <style>{`
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        input[type=number] { -moz-appearance: textfield; }
      `}</style>

      <header className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Track New Job</h2>
        <p className="text-gray-500 mt-2">Enter the details to add this role to your pipeline.</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Company Name */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Company Name</label>
          <input 
            {...register("company")} 
            className={`w-full p-4 border rounded-2xl outline-none transition-all ${errors.company ? 'border-rose-500 bg-rose-50' : 'border-gray-200 focus:ring-2 focus:ring-blue-500'}`} 
            placeholder="e.g. Google" 
          />
          {errors.company && <p className="text-rose-500 text-[10px] font-bold uppercase tracking-wider">{errors.company.message}</p>}
        </div>

        {/* Job Role */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Job Role</label>
          <input 
            {...register("role")} 
            className={`w-full p-4 border rounded-2xl outline-none transition-all ${errors.role ? 'border-rose-500 bg-rose-50' : 'border-gray-200 focus:ring-2 focus:ring-blue-500'}`} 
            placeholder="e.g. Frontend Dev" 
          />
          {errors.role && <p className="text-rose-500 text-[10px] font-bold uppercase tracking-wider">{errors.role.message}</p>}
        </div>

        {/* Location Type */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Location Type</label>
          <select {...register("location")} className="w-full p-4 border border-gray-200 rounded-2xl bg-white outline-none focus:ring-2 focus:ring-blue-500">
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        {/* Platform */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Platform</label>
          <select {...register("platform")} className="w-full p-4 border border-gray-200 rounded-2xl bg-white outline-none focus:ring-2 focus:ring-blue-500">
            <option value="LinkedIn">LinkedIn</option>
            <option value="Indeed">Indeed</option>
            <option value="Wellfound">Wellfound</option>
            <option value="Direct">Direct</option>
          </select>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-blue-500 tracking-widest">Application Status</label>
          <select {...register("status")} className="w-full p-4 border border-blue-200 rounded-2xl bg-white outline-none focus:ring-2 focus:ring-blue-500 font-bold text-blue-600">
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offer">Offer Received</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Salary */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Salary ($)</label>
          <input 
            type="number" 
            {...register("salary")} 
            className={`w-full p-4 border rounded-2xl outline-none transition-all ${errors.salary ? 'border-rose-500 bg-rose-50' : 'border-gray-200 focus:ring-2 focus:ring-blue-500'}`} 
            placeholder="Annual Salary"
          />
          {errors.salary && <p className="text-rose-500 text-[10px] font-bold uppercase tracking-wider">{errors.salary.message}</p>}
        </div>

        {/* Date */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Applied Date</label>
          <input 
            type="date" 
            {...register("appliedDate")} 
            className="w-full p-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>

        {/* Notes */}
        <div className="md:col-span-2 space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Notes</label>
          <textarea 
            {...register("notes")} 
            className="w-full p-4 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 h-32" 
            placeholder="Tech stack, recruiter contact, etc."
          ></textarea>
        </div>

        <button type="submit" className="md:col-span-2 bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-95">
          Save Application
        </button>
      </form>
    </div>
  );
}