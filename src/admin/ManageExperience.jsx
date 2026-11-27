import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiBriefcase } from 'react-icons/fi';
import api from '../api/client';
import { usePortfolio } from '../context/PortfolioContext';

const ManageExperience = () => {
    const { refreshPortfolio } = usePortfolio();
    const [experiences, setExperiences] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        role: '',
        company: '',
        duration: '',
        descTitle: '',
        descText: '',
        order: 1
    });

    const fetchExperiences = async () => {
        try {
            const res = await api.get('/experiences');
            setExperiences(res.data?.data || []);
        } catch (err) {
            toast.error('Failed to load experiences');
        }
    };

    useEffect(() => {
        fetchExperiences();
    }, []);

    const resetForm = () => {
        setForm({ role: '', company: '', duration: '', descTitle: '', descText: '', order: experiences.length + 1 });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (editing) {
                await api.put(`/experiences/${editing._id}`, { ...form, order: Number(form.order) || 1 });
                toast.success('Experience updated!');
            } else {
                await api.post('/experiences', { ...form, order: Number(form.order) || experiences.length + 1 });
                toast.success('Experience added!');
            }
            setIsModalOpen(false);
            setEditing(null);
            resetForm();
            await fetchExperiences();
            await refreshPortfolio();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (exp) => {
        setEditing(exp);
        setForm({
            role: exp.role || '',
            company: exp.company || '',
            duration: exp.duration || '',
            descTitle: exp.descTitle || '',
            descText: exp.descText || '',
            order: exp.order || 1
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this experience entry?')) return;
        try {
            await api.delete(`/experiences/${id}`);
            toast.success('Experience removed');
            await fetchExperiences();
            await refreshPortfolio();
        } catch (err) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Experience.</h1>
                    <p className="text-gray-400 font-medium">Manage your work &amp; internship timeline displayed on the Resume page.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setEditing(null); setIsModalOpen(true); }}
                    className="flex items-center gap-2 px-6 py-4 bg-[#006599] text-white rounded-2xl shadow-xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all"
                >
                    <FiPlus size={18} /> Add Experience
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {experiences.map((exp) => (
                    <div key={exp._id} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 relative group">
                        <div className="absolute top-6 right-6 flex gap-2">
                            <button onClick={() => handleEdit(exp)} className="p-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-gray-500 hover:text-[#006599]"><FiEdit2 size={15} /></button>
                            <button onClick={() => handleDelete(exp._id)} className="p-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-rose-500 hover:text-rose-600"><FiTrash2 size={15} /></button>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-11 w-11 rounded-2xl bg-[#006599]/10 text-[#006599] flex items-center justify-center">
                                <FiBriefcase size={20} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-[#006599]">{exp.duration}</span>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 dark:text-white mb-1">{exp.role}</h3>
                        <p className="text-sm font-semibold text-gray-400 mb-4">{exp.company}</p>
                        {exp.descTitle && <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">{exp.descTitle}</p>}
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{exp.descText}</p>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                    <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[36px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-8 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editing ? 'Edit Experience' : 'Add Experience'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white"><FiX size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-5">
                            <input type="text" required placeholder="Role / Job Title" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" required placeholder="Company Name" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                                <input type="text" required placeholder="Duration (e.g., March 2026 - Present)" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" placeholder="Highlight Title (e.g., TEAM VALUE)" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.descTitle} onChange={(e) => setForm({ ...form, descTitle: e.target.value })} />
                                <input type="number" min="1" placeholder="Display Order" className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} />
                            </div>
                            <textarea rows="4" placeholder="Key learnings, achievements, or responsibilities..." className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.descText} onChange={(e) => setForm({ ...form, descText: e.target.value })} />
                            <button type="submit" disabled={loading} className="w-full py-4 rounded-2xl bg-[#006599] text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                                <FiCheck size={18} /> {loading ? 'Saving...' : (editing ? 'Update Experience' : 'Add Experience')}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageExperience;
