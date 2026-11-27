import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiSave, FiPlus, FiTrash2, FiUpload, FiUser, FiBarChart2, FiShare2, FiLayers } from 'react-icons/fi';
import api from '../api/client';
import { usePortfolio } from '../context/PortfolioContext';

const ManageProfile = () => {
    const { refreshPortfolio } = usePortfolio();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState({ portrait: false, resume: false });

    const [form, setForm] = useState({
        name: '',
        headline: '',
        siteTitle: '',
        careerStartDate: '2024-01-01',
        profileSummary: '',
        portraitUrl: '',
        resumeUrl: '',
        roles: [],
        contact: { email: '', phone: '', location: '' },
        socials: { facebook: '', instagram: '', linkedin: '', github: '' },
        statsConfig: {
            autoCalculateProjects: false,
            projectsCompletedOverride: '50+',
            autoCalculateExperience: false,
            yearsExperienceOverride: '2.5+',
            happyClients: '40+',
            successRate: '99%',
            cupsOfCoffee: '1000+'
        }
    });

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile');
            if (res.data?.data) {
                setForm((prev) => ({
                    ...prev,
                    ...res.data.data,
                    contact: { ...prev.contact, ...(res.data.data.contact || {}) },
                    socials: { ...prev.socials, ...(res.data.data.socials || {}) },
                    statsConfig: { ...prev.statsConfig, ...(res.data.data.statsConfig || {}) },
                    roles: res.data.data.roles || []
                }));
            }
        } catch (err) {
            toast.error('Failed to load profile settings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/profile', form);
            await refreshPortfolio();
            toast.success('Profile, Roles & Dynamic Stats updated!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    const handleRoleChange = (idx, field, value) => {
        const updated = [...form.roles];
        updated[idx] = { ...updated[idx], [field]: value };
        setForm({ ...form, roles: updated });
    };

    const addRole = () => {
        setForm({ ...form, roles: [...form.roles, { title: '', description: '' }] });
    };

    const removeRole = (idx) => {
        setForm({ ...form, roles: form.roles.filter((_, i) => i !== idx) });
    };

    const handleFileUpload = async (type, file) => {
        if (!file) return;
        setUploading((prev) => ({ ...prev, [type]: true }));
        const fd = new FormData();
        fd.append(type, file);
        try {
            const res = await api.post(`/profile/${type}`, fd);
            if (res.data?.data) {
                setForm((prev) => ({ ...prev, ...res.data.data }));
                await refreshPortfolio();
                toast.success(type === 'portrait' ? 'Portrait photo updated!' : 'Resume PDF updated!');
            }
        } catch (err) {
            toast.error(`Failed to upload ${type}`);
        } finally {
            setUploading((prev) => ({ ...prev, [type]: false }));
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <div className="w-10 h-10 border-4 border-[#006599] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <form onSubmit={handleSave} className="space-y-10 pb-16">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Profile &amp; Dynamic Stats.</h1>
                    <p className="text-gray-400 font-medium">Manage your hero roles, counts, contact info, social links, portrait &amp; resume.</p>
                </div>
                <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#006599] hover:bg-black dark:hover:bg-white dark:hover:text-black text-white font-black uppercase tracking-widest text-xs shadow-xl transition-all"
                >
                    <FiSave size={18} />
                    {saving ? 'Saving...' : 'Save All Changes'}
                </button>
            </div>

            {/* Dynamic Counts / Stats Section */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 space-y-6">
                <div className="flex items-center gap-3">
                    <FiBarChart2 className="text-[#006599]" size={22} />
                    <h2 className="text-xl font-black text-gray-900 dark:text-white">Dynamic Counts &amp; Stats (Hero + Stats Bar)</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Projects Count Display</label>
                        <input
                            type="text"
                            disabled={form.statsConfig.autoCalculateProjects}
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white disabled:opacity-50"
                            value={form.statsConfig.projectsCompletedOverride}
                            onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, projectsCompletedOverride: e.target.value } })}
                        />
                        <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer pt-1">
                            <input
                                type="checkbox"
                                checked={!!form.statsConfig.autoCalculateProjects}
                                onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, autoCalculateProjects: e.target.checked } })}
                            />
                            Auto-count from live Projects in DB
                        </label>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Years Experience Display</label>
                        <input
                            type="text"
                            disabled={form.statsConfig.autoCalculateExperience}
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white disabled:opacity-50"
                            value={form.statsConfig.yearsExperienceOverride}
                            onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, yearsExperienceOverride: e.target.value } })}
                        />
                        <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer pt-1">
                            <input
                                type="checkbox"
                                checked={!!form.statsConfig.autoCalculateExperience}
                                onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, autoCalculateExperience: e.target.checked } })}
                            />
                            Auto-calculate from Career Start Date
                        </label>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Career Start Date</label>
                        <input
                            type="date"
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white"
                            value={form.careerStartDate || ''}
                            onChange={(e) => setForm({ ...form, careerStartDate: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Happy Clients</label>
                        <input
                            type="text"
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white"
                            value={form.statsConfig.happyClients}
                            onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, happyClients: e.target.value } })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Success Rate</label>
                        <input
                            type="text"
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white"
                            value={form.statsConfig.successRate}
                            onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, successRate: e.target.value } })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Cups of Coffee</label>
                        <input
                            type="text"
                            className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white"
                            value={form.statsConfig.cupsOfCoffee}
                            onChange={(e) => setForm({ ...form, statsConfig: { ...form.statsConfig, cupsOfCoffee: e.target.value } })}
                        />
                    </div>
                </div>
            </div>

            {/* Identity & Media Uploads */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 space-y-6">
                <div className="flex items-center gap-3">
                    <FiUser className="text-[#006599]" size={22} />
                    <h2 className="text-xl font-black text-gray-900 dark:text-white">Identity, Portrait &amp; Resume</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                        <input type="text" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Headline</label>
                        <input type="text" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Browser Tab Title</label>
                        <input type="text" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.siteTitle} onChange={(e) => setForm({ ...form, siteTitle: e.target.value })} />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Resume Profile Summary</label>
                    <textarea rows="3" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.profileSummary} onChange={(e) => setForm({ ...form, profileSummary: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <label className="flex items-center justify-between p-5 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-700 cursor-pointer hover:border-[#006599]">
                        <div className="flex items-center gap-3">
                            <FiUpload className="text-[#006599]" size={20} />
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{uploading.portrait ? 'Uploading Portrait...' : 'Upload New Portrait Photo'}</p>
                                <p className="text-xs text-gray-400 truncate max-w-[220px]">{form.portraitUrl || 'Using default built-in portrait'}</p>
                            </div>
                        </div>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload('portrait', e.target.files[0])} />
                    </label>

                    <label className="flex items-center justify-between p-5 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-700 cursor-pointer hover:border-[#006599]">
                        <div className="flex items-center gap-3">
                            <FiUpload className="text-[#006599]" size={20} />
                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{uploading.resume ? 'Uploading Resume...' : 'Upload New Resume PDF'}</p>
                                <p className="text-xs text-gray-400 truncate max-w-[220px]">{form.resumeUrl || '/Dixit_Resume.pdf'}</p>
                            </div>
                        </div>
                        <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload('resume', e.target.files[0])} />
                    </label>
                </div>
            </div>

            {/* Hero Rotating Roles */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <FiLayers className="text-[#006599]" size={22} />
                        <h2 className="text-xl font-black text-gray-900 dark:text-white">Hero Rotating Roles &amp; Descriptions</h2>
                    </div>
                    <button type="button" onClick={addRole} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006599]/10 text-[#006599] text-xs font-black uppercase tracking-wider">
                        <FiPlus /> Add Role
                    </button>
                </div>

                <div className="space-y-4">
                    {form.roles.map((role, idx) => (
                        <div key={idx} className="p-5 rounded-2xl bg-gray-50 dark:bg-zinc-800/60 space-y-3 relative">
                            <div className="flex items-center gap-3">
                                <input
                                    type="text"
                                    placeholder="Role Title (e.g., Flutter Mobile App Developer)"
                                    className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 text-sm font-bold text-gray-900 dark:text-white"
                                    value={role.title}
                                    onChange={(e) => handleRoleChange(idx, 'title', e.target.value)}
                                />
                                {form.roles.length > 1 && (
                                    <button type="button" onClick={() => removeRole(idx)} className="p-3 text-rose-500 hover:bg-rose-500/10 rounded-xl">
                                        <FiTrash2 />
                                    </button>
                                )}
                            </div>
                            <textarea
                                rows="2"
                                placeholder="Matched description for this role..."
                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 text-xs text-gray-700 dark:text-gray-300"
                                value={role.description}
                                onChange={(e) => handleRoleChange(idx, 'description', e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact & Social Links */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 space-y-6">
                <div className="flex items-center gap-3">
                    <FiShare2 className="text-[#006599]" size={22} />
                    <h2 className="text-xl font-black text-gray-900 dark:text-white">Contact Info &amp; Social Links</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <input type="email" placeholder="Email" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.contact.email} onChange={(e) => setForm({ ...form, contact: { ...form.contact, email: e.target.value } })} />
                    <input type="text" placeholder="Phone" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.contact.phone} onChange={(e) => setForm({ ...form, contact: { ...form.contact, phone: e.target.value } })} />
                    <input type="text" placeholder="Location" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm font-bold text-gray-900 dark:text-white" value={form.contact.location} onChange={(e) => setForm({ ...form, contact: { ...form.contact, location: e.target.value } })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="url" placeholder="GitHub URL" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.socials.github} onChange={(e) => setForm({ ...form, socials: { ...form.socials, github: e.target.value } })} />
                    <input type="url" placeholder="LinkedIn URL" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.socials.linkedin} onChange={(e) => setForm({ ...form, socials: { ...form.socials, linkedin: e.target.value } })} />
                    <input type="url" placeholder="Facebook URL" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.socials.facebook} onChange={(e) => setForm({ ...form, socials: { ...form.socials, facebook: e.target.value } })} />
                    <input type="url" placeholder="Instagram URL" className="px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white" value={form.socials.instagram || ''} onChange={(e) => setForm({ ...form, socials: { ...form.socials, instagram: e.target.value } })} />
                </div>
            </div>
        </form>
    );
};

export default ManageProfile;
