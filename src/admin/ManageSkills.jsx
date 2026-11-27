import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiCpu, FiSearch } from 'react-icons/fi';
import api from '../api/client';

const ManageSkills = () => {
    const [skillsData, setSkillsData] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        icon: 'FaReact',
        color: '#06B6D4',
        skills: [{ name: '', level: 85, icon: 'FaCode', color: '#06B6D4' }],
    });

    const fetchSkills = async () => {
        try {
            const res = await api.get('/skills');
            setSkillsData(res.data?.data || []);
        } catch (error) {
            toast.error('Failed to fetch skills');
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            icon: 'FaReact',
            color: '#06B6D4',
            skills: [{ name: '', level: 85, icon: 'FaCode', color: '#06B6D4' }],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validSkills = formData.skills.filter((s) => s.name.trim() !== '');
        if (!formData.title.trim() || validSkills.length === 0) {
            toast.warning('Category title and at least one skill are required');
            return;
        }
        setLoading(true);
        try {
            const payload = { ...formData, skills: validSkills };
            if (editingSkill) {
                await api.put(`/skills/${editingSkill._id}`, payload);
                toast.success('Skill category updated');
            } else {
                await api.post('/skills', payload);
                toast.success('Skill category added');
            }
            setIsModalOpen(false);
            setEditingSkill(null);
            resetForm();
            fetchSkills();
        } catch (err) {
            toast.error('Save failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (cat) => {
        setEditingSkill(cat);
        setFormData({
            title: cat.title || cat.category || '',
            icon: cat.icon || 'FaReact',
            color: cat.color || '#06B6D4',
            skills: (cat.skills || []).map((s) =>
                typeof s === 'string'
                    ? { name: s, level: 85, icon: 'FaCode', color: '#06B6D4' }
                    : { name: s.name, level: s.level || 85, icon: s.icon || 'FaCode', color: s.color || '#06B6D4' }
            ),
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this skill category?')) return;
        try {
            await api.delete(`/skills/${id}`);
            toast.success('Category deleted');
            fetchSkills();
        } catch (err) {
            toast.error('Delete failed');
        }
    };

    const updateSkillRow = (idx, field, val) => {
        const updated = [...formData.skills];
        updated[idx] = { ...updated[idx], [field]: field === 'level' ? Number(val) : val };
        setFormData({ ...formData, skills: updated });
    };

    const filteredSkills = skillsData.filter((s) =>
        (s.title || s.category || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Skills.</h1>
                    <p className="text-gray-400 font-medium">Manage skill categories and proficiency levels (shown on Home &amp; Skills pages).</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search category..." className="pl-11 pr-4 py-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-sm text-gray-900 dark:text-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <button onClick={() => { resetForm(); setEditingSkill(null); setIsModalOpen(true); }} className="flex items-center gap-2 px-6 py-3.5 bg-[#006599] text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl">
                        <FiPlus size={18} /> New Category
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSkills.map((cat) => (
                    <div key={cat._id} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 relative">
                        <div className="flex items-center justify-between mb-6">
                            <div className="h-12 w-12 rounded-2xl bg-[#006599]/10 text-[#006599] flex items-center justify-center"><FiCpu size={22} /></div>
                            <div className="flex gap-2">
                                <button onClick={() => handleEdit(cat)} className="p-2.5 bg-gray-50 dark:bg-zinc-800 text-gray-500 hover:text-[#006599] rounded-xl"><FiEdit2 size={14} /></button>
                                <button onClick={() => handleDelete(cat._id)} className="p-2.5 bg-gray-50 dark:bg-zinc-800 text-rose-500 rounded-xl"><FiTrash2 size={14} /></button>
                            </div>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 dark:text-white mb-4">{cat.title || cat.category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {(cat.skills || []).map((s, i) => (
                                <span key={i} className="px-3.5 py-1.5 bg-gray-50 dark:bg-zinc-800 text-xs font-bold text-gray-600 dark:text-gray-300 rounded-full">
                                    {typeof s === 'string' ? s : `${s.name} (${s.level || 85}%)`}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
                    <div className="bg-white dark:bg-zinc-950 w-full max-w-2xl rounded-[36px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-8 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editingSkill ? 'Edit Skill Category' : 'Add Skill Category'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400"><FiX size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" required placeholder="Category Name (e.g. Frontend & Mobile)" className="px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-900 text-sm font-bold text-gray-900 dark:text-white" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                                <input type="text" placeholder="Icon (FaReact, FaNodeJs, FaDatabase)" className="px-5 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-900 text-sm font-bold text-gray-900 dark:text-white" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })} />
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Skills &amp; Proficiency (%)</label>
                                    <button type="button" onClick={() => setFormData({ ...formData, skills: [...formData.skills, { name: '', level: 85, icon: 'FaCode', color: '#06B6D4' }] })} className="text-xs font-bold text-[#006599]">+ Add Skill</button>
                                </div>
                                {formData.skills.map((skill, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <input type="text" placeholder="Skill name (e.g. Flutter)" className="flex-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-900 text-xs font-bold text-gray-900 dark:text-white" value={skill.name} onChange={(e) => updateSkillRow(idx, 'name', e.target.value)} />
                                        <input type="number" min="1" max="100" className="w-20 px-3 py-3 rounded-xl bg-gray-50 dark:bg-zinc-900 text-xs font-bold text-gray-900 dark:text-white" value={skill.level} onChange={(e) => updateSkillRow(idx, 'level', e.target.value)} />
                                        {formData.skills.length > 1 && (
                                            <button type="button" onClick={() => setFormData({ ...formData, skills: formData.skills.filter((_, i) => i !== idx) })} className="p-3 text-rose-500"><FiTrash2 size={15} /></button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button type="submit" disabled={loading} className="w-full py-4 rounded-2xl bg-[#006599] text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                                <FiCheck size={18} /> {loading ? 'Saving...' : 'Save Category'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageSkills;
