import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useApplications } from '../context/ApplicationContext';

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, updateApplication } = useApplications();
  const appToEdit = applications.find(a => a.id === id);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (appToEdit) reset(appToEdit);
  }, [appToEdit, reset]);

  const onSubmit = (data) => {
    updateApplication(id, { ...data, salary: Number(data.salary) });
    navigate('/applications');
  };

  if (!appToEdit) return <div className="p-20 text-center text-gray-500">Not found.</div>;

  return (
    <div className="max-w-2xl mx-auto p-10 bg-white rounded-3xl shadow-sm border border-gray-100 mt-4">
      <style>{`
        input::-webkit-outer-spin-button, input::-webkit-inner-spin-button {
          -webkit-appearance: none; margin: 0;
        }
        input[type=number] { -moz-appearance: textfield; }
      `}</style>

      <header className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900">Edit Application</h2>
        <p className="text-gray-500 mt-2 font-medium italic">{appToEdit.company} — {appToEdit.role}</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Company</label>
          <input {...register("company")} className="w-full p-4 border border-gray-200 rounded-2xl outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Role</label>
          <input {...register("role")} className="w-full p-4 border border-gray-200 rounded-2xl outline-none" />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-blue-500 tracking-widest">Status</label>
          <select {...register("status")} className="w-full p-4 border border-blue-200 rounded-2xl bg-white font-bold text-blue-600">
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Salary ($)</label>
          <input type="number" {...register("salary")} className="w-full p-4 border border-gray-200 rounded-2xl outline-none" />
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Notes</label>
          <textarea {...register("notes")} className="w-full p-4 border border-gray-200 rounded-2xl h-32"></textarea>
        </div>

        <button type="submit" className="md:col-span-2 bg-blue-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-blue-100">
          Update Application
        </button>
      </form>
    </div>
  );
}