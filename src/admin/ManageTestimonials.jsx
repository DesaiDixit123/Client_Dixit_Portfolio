import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiStar } from 'react-icons/fi';
import api from '../api/client';

const ManageTestimonials = () => {
    const [items, setItems] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ name: '', role: '', projectName: '', projectId: '', rating: 5, imageUrl: '', content: '' });
    const [projects, setProjects] = useState([]);
    const [file, setFile] = useState(null);

    const fetchItems = async () => {
        try {
            const [res, projRes] = await Promise.all([api.get('/testimonials'), api.get('/projects')]);
            setItems(res.data?.data || []);
            setProjects(projRes.data?.data || []);
        } catch (err) {
            toast.error('Failed to fetch testimonials');
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const resetForm = () => {
        setForm({ name: '', role: '', projectName: '', projectId: '', rating: 5, imageUrl: '', content: '' });
        setFile(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const fd = new FormData();
            fd.append('name', form.name);
            fd.append('role', form.role);
            fd.append('projectName', form.projectName);
            fd.append('projectId', form.projectId);
            fd.append('rating', String(form.rating));
            fd.append('content', form.content);
            if (file) fd.append('image', file);
            else fd.append('imageUrl', form.imageUrl);

            if (editing) {
                await api.put(`/testimonials/${editing._id}`, fd);
                toast.success('Testimonial updated!');
            } else {
                await api.post('/testimonials', fd);
                toast.success('Testimonial added!');
            }
            setIsModalOpen(false);
            setEditing(null);
            resetForm();
            fetchItems();
        } catch (err) {
            toast.error('Save failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        setEditing(item);
        setForm({
            name: item.name || '',
            role: item.role || '',
            projectName: item.projectName || '',
            projectId: item.projectId || '',
            rating: item.rating || 5,
            imageUrl: item.image || '',
            content: item.content || ''
        });
        setFile(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this testimonial?')) return;
        try {
            await api.delete(`/testimonials/${id}`);
            toast.success('Testimonial deleted');
            fetchItems();
        } catch (err) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Testimonials.</h1>
                    <p className="text-gray-400 font-medium">Manage client success stories shown on the Home page.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setEditing(null); setIsModalOpen(true); }}
                    className="flex items-center gap-2 px-6 py-4 bg-[#006599] text-white rounded-2xl shadow-xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all"
                >
                    <FiPlus size={18} /> Add Review
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map((item) => (
                    <div key={item._id} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 relative">
                        <div className="absolute top-6 right-6 flex gap-2">
                            <button onClick={() => handleEdit(item)} className="p-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-gray-500 hover:text-[#006599]"><FiEdit2 size={15} /></button>
                            <button onClick={() => handleDelete(item._id)} className="p-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-rose-500 hover:text-rose-600"><FiTrash2 size={15} /></button>
                        </div>
                        <div className="flex gap-1 mb-4 text-amber-400">
                            {[...Array(item.rating || 5)].map((_, i) => <FiStar key={i} className="fill-amber-400" />)}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 italic mb-6">"{item.content}"</p>
                        <div className="flex items-center gap-3">
                            {item.image ? (
                                <img src={item.image} alt={item.name} className="w-11 h-11 rounded-full object-cover" />
                            ) : (
                                <div className="w-11 h-11 rounded-full bg-[#006599]/10 text-[#006599] flex items-center justify-center font-bold">{item.name?.charAt(0)}</div>
                            )}
                            <div>
                                <h3 className="font-black text-gray-900 dark:text-white text-sm">{item.name}</h3>
                                <p className="text-xs text-gray-400">{item.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                    <div className="bg-white dark:bg-zinc-900 w-full max-w-xl rounded-[36px] shadow-2xl overflow-hidden">
                        <div className="p-8 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editing ? 'Edit Review' : 'New Client Review'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400"><FiX size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" required placeholder="Client Name" className="px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                                <input type="text" placeholder="Role / Company" className="px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                            </div>
                            <select
                                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white"
                                value={form.projectId}
                                onChange={(e) => {
                                    const sel = projects.find((p) => p._id === e.target.value);
                                    setForm({ ...form, projectId: e.target.value, projectName: sel ? sel.title : '' });
                                }}
                            >
                                <option value="">Link to Portfolio Project (optional)</option>
                                {projects.map((p) => <option key={p._id} value={p._id}>{p.title} ({p.projectLanguage})</option>)}
                            </select>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="number" min="1" max="5" placeholder="Rating (1-5)" className="px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
                                <input type="file" accept="image/*" className="px-4 py-3 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-xs text-gray-500" onChange={(e) => setFile(e.target.files[0])} />
                            </div>
                            <textarea rows="4" required placeholder="Client review text..." className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
                            <button type="submit" disabled={loading} className="w-full py-4 rounded-2xl bg-[#006599] text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                                <FiCheck size={18} /> {loading ? 'Saving...' : 'Save Review'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageTestimonials;
