import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiZap, FiCpu, FiMessageSquare, FiTrendingUp, FiClock, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../api/client';

const AdminDashboard = () => {
    const [summary, setSummary] = useState({
        counts: { projects: 0, services: 0, totalSkills: 0, experiences: 0, testimonials: 0, inquiries: 0, unreadInquiries: 0 },
        display: { projectsCompleted: '0', yearsExperience: '0', happyClients: '0', successRate: '0%' },
        recentInquiries: [],
        recentProjects: []
    });

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const res = await api.get('/stats/summary');
                if (res.data?.data) {
                    setSummary(res.data.data);
                }
            } catch (error) {
                console.error('Error fetching dashboard summary:', error);
            }
        };
        fetchSummary();
    }, []);

    const statCards = [
        { label: 'Live Projects', value: summary.counts.projects, sub: `Hero: ${summary.display.projectsCompleted}`, icon: FiBriefcase, color: 'bg-blue-500', to: '/admin/projects' },
        { label: 'Experience Roles', value: summary.counts.experiences, sub: `Display: ${summary.display.yearsExperience} yrs`, icon: FiClock, color: 'bg-cyan-500', to: '/admin/experience' },
        { label: 'Active Services', value: summary.counts.services, sub: 'Portfolio offerings', icon: FiZap, color: 'bg-emerald-500', to: '/admin/services' },
        { label: 'Tracked Skills', value: summary.counts.totalSkills, sub: `${summary.counts.skillCategories || 0} categories`, icon: FiCpu, color: 'bg-amber-500', to: '/admin/skills' },
        { label: 'Client Reviews', value: summary.counts.testimonials, sub: 'Success stories', icon: FiStar, color: 'bg-purple-500', to: '/admin/testimonials' },
        { label: 'User Inquiries', value: summary.counts.inquiries, sub: `${summary.counts.unreadInquiries || 0} unread`, icon: FiMessageSquare, color: 'bg-rose-500', to: '/admin/inquiries' },
    ];

    return (
        <div>
            <div className="mb-12">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-4">Command Center.</h1>
                <p className="text-gray-400 font-medium">Real-time overview of your dynamic portfolio ecosystem.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {statCards.map((stat, idx) => (
                    <Link key={idx} to={stat.to}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.06 }}
                            className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 hover:border-[#006599]/40 transition-all shadow-xl shadow-black/[0.02]"
                        >
                            <div className={`h-12 w-12 ${stat.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                                <stat.icon size={20} />
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
                            <div className="flex items-baseline justify-between">
                                <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tight italic">{stat.value}</p>
                                <span className="text-xs font-semibold text-gray-400">{stat.sub}</span>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-[36px] border border-gray-100 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Recent Inquiries</h3>
                        <FiTrendingUp className="text-[#006599]" />
                    </div>
                    <div className="space-y-4">
                        {summary.recentInquiries?.length > 0 ? (
                            summary.recentInquiries.map((inq) => (
                                <div key={inq._id} className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-800/50 flex items-center justify-between gap-4">
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{inq.name || inq.fullname}</p>
                                        <p className="text-xs text-gray-400 truncate">{inq.subject || inq.message}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${inq.status === 'read' ? 'bg-gray-200 text-gray-600' : 'bg-emerald-500/15 text-emerald-500'}`}>
                                        {inq.status || 'unread'}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-400 text-sm font-medium italic">New contact form messages will appear here in real time.</p>
                        )}
                    </div>
                </div>

                <div className="bg-[#006599] p-10 rounded-[36px] text-white relative overflow-hidden group">
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <h3 className="text-2xl font-black tracking-tight mb-4">100% Dynamic Portfolio</h3>
                            <p className="text-white/80 text-sm font-medium max-w-md leading-relaxed">
                                Every section — Hero Roles, Dynamic Counts, Experience Timeline, Projects, Skills, Services, Testimonials, and Inquiries — updates live from this Admin Studio.
                            </p>
                        </div>
                        <div className="mt-10 flex flex-wrap gap-3">
                            <Link to="/admin/profile" className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-black uppercase tracking-wider transition-all">Edit Stats &amp; Roles</Link>
                            <Link to="/admin/experience" className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-black uppercase tracking-wider transition-all">Manage Experience</Link>
                        </div>
                    </div>
                    <FiBriefcase className="absolute -bottom-10 -right-10 text-white/5 h-64 w-64 group-hover:scale-110 transition-transform duration-1000" />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
