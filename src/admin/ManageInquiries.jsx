import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiUser, FiCalendar, FiTrash2, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';
import api from '../api/client';

const ManageInquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchInquiries = async () => {
        try {
            const res = await api.get('/contact');
            setInquiries(res.data?.data || []);
        } catch (error) {
            toast.error('Failed to fetch inquiries');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInquiries();
    }, []);

    const handleMarkRead = async (id, currentStatus) => {
        try {
            const nextStatus = currentStatus === 'read' ? 'unread' : 'read';
            await api.patch(`/contact/${id}`, { status: nextStatus });
            fetchInquiries();
        } catch (error) {
            toast.error('Status update failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this inquiry?')) return;
        try {
            await api.delete(`/contact/${id}`);
            toast.success('Inquiry removed');
            fetchInquiries();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2">Inquiries.</h1>
                <p className="text-gray-400 font-medium">Live messages submitted via your Contact form.</p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="w-10 h-10 border-4 border-[#006599] border-t-transparent rounded-full animate-spin" />
                </div>
            ) : inquiries.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-[40px] border border-gray-100 dark:border-zinc-800">
                    <FiMessageSquare size={48} className="mx-auto text-gray-200 mb-6" />
                    <p className="text-gray-400 font-medium">No inquiries yet. Keep building!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {inquiries.map((inquiry) => (
                        <div key={inquiry._id} className="bg-white dark:bg-zinc-900 p-8 rounded-[36px] border border-gray-100 dark:border-zinc-800 relative">
                            <div className="absolute top-6 right-6 flex items-center gap-2">
                                <button
                                    onClick={() => handleMarkRead(inquiry._id, inquiry.status)}
                                    title="Toggle read/unread"
                                    className={`p-2.5 rounded-xl transition-colors ${inquiry.status === 'read' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400 hover:text-emerald-500'}`}
                                >
                                    <FiCheckCircle size={18} />
                                </button>
                                <button onClick={() => handleDelete(inquiry._id)} className="p-2.5 rounded-xl bg-gray-100 dark:bg-zinc-800 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors">
                                    <FiTrash2 size={18} />
                                </button>
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 bg-[#006599]/10 rounded-2xl flex items-center justify-center text-[#006599]">
                                    <FiUser size={20} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">{inquiry.name || inquiry.fullname}</h3>
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#006599]">
                                        <FiMail size={12} />
                                        <span>{inquiry.email}</span>
                                    </div>
                                </div>
                            </div>

                            {inquiry.subject && (
                                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">{inquiry.subject}</p>
                            )}

                            <div className="bg-gray-50 dark:bg-zinc-800/50 p-5 rounded-2xl mb-6">
                                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">"{inquiry.message || inquiry.discription}"</p>
                            </div>

                            <div className="flex items-center justify-between text-gray-400">
                                <div className="flex items-center gap-2 text-xs font-bold">
                                    <FiCalendar size={12} />
                                    <span>{inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleDateString() : 'Today'}</span>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${inquiry.status === 'read' ? 'bg-gray-200 text-gray-600' : 'bg-emerald-500/15 text-emerald-500'}`}>
                                    {inquiry.status || 'unread'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageInquiries;
