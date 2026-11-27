import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiLayers } from 'react-icons/fi';
import api from '../api/client';

const ICON_OPTIONS = ['FiMonitor', 'FiServer', 'FiSmartphone', 'FiDatabase', 'FiActivity', 'FiLock', 'FiLayers', 'FiCode', 'FiCpu', 'FiUsers', 'FiGrid', 'FiEdit3'];

const ManageServices = () => {
    const [services, setServices] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        icon: 'FiMonitor',
        description: '',
        features: ['', '', ''],
    });

    const fetchServices = async () => {
        try {
            const res = await api.get('/services');
            setServices(res.data?.data || []);
        } catch (error) {
            toast.error('Failed to fetch services');
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                ...formData,
                features: formData.features.filter((p) => p.trim() !== '')
            };
            if (editingService) {
                await api.put(`/services/${editingService._id}`, payload);
                toast.success('Service updated');
            } else {
                await api.post('/services', payload);
                toast.success('Service added');
            }
            setIsModalOpen(false);
            setEditingService(null);
            resetForm();
            fetchServices();
        } catch (error) {
            toast.error('Action failed');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({ title: '', icon: 'FiMonitor', description: '', features: ['', '', ''] });
    };

    const handleEdit = (service) => {
        setEditingService(service);
        const list = service.features || service.points || [];
        setFormData({
            title: service.title,
            icon: service.icon || 'FiMonitor',
            description: service.description || '',
            features: list.length ? [...list] : ['', '', ''],
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this service?')) return;
        try {
            await api.delete(`/services/${id}`);
            toast.success('Service removed');
            fetchServices();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const handleFeatureChange = (idx, val) => {
        const updated = [...formData.features];
        updated[idx] = val;
        setFormData({ ...formData, features: updated });
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Services.</h1>
                    <p className="text-gray-400 font-medium">Define your expertise and offerings.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setEditingService(null); setIsModalOpen(true); }}
                    className="p-4 bg-[#006599] text-white rounded-2xl shadow-xl hover:bg-black transition-all"
                >
                    <FiPlus size={24} />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                    <div key={service._id} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 group relative">
                        <div className="absolute top-6 right-6 flex gap-2">
                            <button onClick={() => handleEdit(service)} className="p-2 text-gray-400 hover:text-[#006599]"><FiEdit2 size={16} /></button>
                            <button onClick={() => handleDelete(service._id)} className="p-2 text-rose-500 hover:text-rose-600"><FiTrash2 size={16} /></button>
                        </div>
                        <div className="h-12 w-12 bg-gray-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-[#006599] mb-6">
                            <FiLayers size={20} />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 italic">{service.title}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">{service.description}</p>
                        <div className="space-y-1.5">
                            {(service.features || service.points || []).map((p, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className="h-1.5 w-1.5 bg-[#006599] rounded-full" />
                                    <span className="text-xs text-gray-500 font-medium">{p}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                    <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="p-8 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                            <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editingService ? 'Edit Service' : 'New Service'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400"><FiX size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-5">
                            <input type="text" required placeholder="Service Title" className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })}>
                                {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                            </select>
                            <textarea rows="3" required placeholder="Service Description" className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Key Features</label>
                                {formData.features.map((feat, idx) => (
                                    <input key={idx} type="text" placeholder={`Feature ${idx + 1}`} className="w-full px-5 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 text-xs font-medium text-gray-900 dark:text-white" value={feat} onChange={(e) => handleFeatureChange(idx, e.target.value)} />
                                ))}
                                <button type="button" onClick={() => setFormData({ ...formData, features: [...formData.features, ''] })} className="text-xs font-bold text-[#006599]">+ Add Feature</button>
                            </div>
                            <button type="submit" disabled={loading} className="w-full py-4 rounded-2xl bg-[#006599] text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                                <FiCheck size={18} /> {loading ? 'Saving...' : (editingService ? 'Update Service' : 'Add Service')}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageServices;
