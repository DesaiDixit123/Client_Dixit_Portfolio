import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProjects, fetchProjectsById } from './api/projectsApi';
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiCode, FiGithub, FiX, FiMaximize2, FiSmartphone } from 'react-icons/fi';
import { FaGooglePlay } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import useSEO from '../hooks/useSEO';

export default function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [relatedProjects, setRelatedProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lightboxImg, setLightboxImg] = useState(null);
    const [activeAppTab, setActiveAppTab] = useState('ALL');

    useSEO({
        title: project ? `${project.title} (${project.projectLanguage}) | Dixit Desai` : "Project Details | Dixit Desai",
        description: project?.shortDescription || "Explore live project architecture, screenshots, and features built by Dixit Desai.",
        canonicalPath: `/projects/${id}`,
        image: project?.image1 || undefined,
    });

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setLoading(true);
        setActiveAppTab('ALL');
        const getProject = async () => {
            try {
                const [response, allRes] = await Promise.all([
                    fetchProjectsById(id),
                    fetchProjects()
                ]);
                let data = response?.data || response;
                if (Array.isArray(data) && data.length > 0) {
                    data = data[0];
                }
                setProject(data);

                const allProjects = Array.isArray(allRes?.data) ? allRes.data : (Array.isArray(allRes) ? allRes : []);
                if (data?.projectLanguage) {
                    const sameLang = allProjects.filter(
                        (p) => p._id !== data._id && p.projectLanguage?.toLowerCase() === data.projectLanguage.toLowerCase()
                    );
                    setRelatedProjects(sameLang);
                } else {
                    setRelatedProjects([]);
                }
            } catch (error) {
                console.error("Error loading project details:", error);
            } finally {
                setLoading(false);
            }
        };
        getProject();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#030014] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-gray-800 border-t-cyan-500 animate-spin"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen bg-[#030014] text-white flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-bold text-gray-400">Project Not Found</h2>
                <Link to="/" className="text-cyan-400 hover:text-cyan-300 px-6 py-2 rounded-full border border-cyan-500">Return to Portfolio</Link>
            </div>
        );
    }

    const isMobile = !!project.isMobileApp || project.projectLanguage?.toLowerCase() === 'flutter';
    const apps = Array.isArray(project.apps) ? project.apps : [];

    // Build gallery items for web vs multi-app mobile projects
    const webImages = [project.image1, project.image2, project.image3, project.image4, project.image5].filter(Boolean);
    const mobileGallery = apps.length > 0
        ? apps.flatMap((app) =>
              (app.screenshots || []).map((url, idx) => ({
                  url,
                  appName: app.name,
                  label: `${app.name} — Screen ${idx + 1}`
              }))
          )
        : webImages.map((url, idx) => ({ url, appName: project.title, label: `Screen ${idx + 1}` }));

    const visibleMobileShots =
        activeAppTab === 'ALL'
            ? mobileGallery
            : mobileGallery.filter((item) => item.appName === activeAppTab);

    const heroImage = project.image1 || mobileGallery[0]?.url;

    return (
        <section className="min-h-screen bg-[#030014] text-gray-300 pt-32 pb-20 font-sans relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full filter blur-[120px] opacity-40 z-0 pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full filter blur-[150px] opacity-40 z-0 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Back Button */}
                <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-12 transition-all duration-300"
                    data-aos="fade-right"
                >
                    <div className="w-8 h-8 rounded-full border border-gray-800 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all">
                        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    </div>
                    <span className="font-medium">Back to Projects</span>
                </Link>

                {/* Header Section */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
                    {/* Main Project Image (Left) */}
                    {heroImage && (
                        <div
                            className="relative group w-full cursor-pointer"
                            data-aos="zoom-in"
                            data-aos-delay="200"
                            onClick={() => setLightboxImg(heroImage)}
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className={`relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl ${isMobile ? "aspect-[4/3] bg-gradient-to-br from-[#0B0F19] via-[#13192B] to-[#0B0F19] flex items-center justify-center p-6" : "aspect-[16/10] bg-gray-900"}`}>
                                <img
                                    src={heroImage}
                                    alt={project.title}
                                    className={isMobile ? "h-full w-auto max-w-full object-contain rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-105" : "w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"}
                                />
                                {!isMobile && <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/50 via-transparent to-transparent" />}
                            </div>
                        </div>
                    )}

                    {/* Project Info (Right) */}
                    <div data-aos="fade-left" className="space-y-6">
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5 mb-5">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
                                    {isMobile ? <FiSmartphone className="text-sm" /> : <FiCode className="text-sm" />}
                                    {project.projectLanguage || "Web Development"}
                                </div>
                                {apps.length > 1 && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-bold uppercase tracking-wider">
                                        {apps.length} Play Store Apps
                                    </span>
                                )}
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-[1.1] tracking-tight">
                                {project.title}
                            </h1>

                            {project.shortDescription && (
                                <p className="text-gray-300 text-base md:text-lg leading-relaxed font-normal">
                                    {project.shortDescription}
                                </p>
                            )}
                        </div>

                        {/* Play Store Buttons (for single or multi-app Flutter projects) OR Live Preview Button */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            {apps.length > 0 ? (
                                apps.map((app, i) => (
                                    <a
                                        key={i}
                                        href={app.playStoreUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:-translate-y-1"
                                    >
                                        <FaGooglePlay className="text-base" />
                                        <span>{app.name}</span>
                                    </a>
                                ))
                            ) : (
                                (project.previewLink || project.liveLink) && (
                                    <a
                                        href={(project.previewLink || project.liveLink).startsWith('http') ? (project.previewLink || project.liveLink) : `https://${(project.previewLink || project.liveLink)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:-translate-y-1"
                                    >
                                        <FiExternalLink className="text-xl" />
                                        Live Preview
                                    </a>
                                )
                            )}

                            {project.githubLink && (
                                <a
                                    href={project.githubLink.startsWith('http') ? project.githubLink : `https://${project.githubLink}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                                >
                                    <FiGithub className="text-xl" />
                                    GitHub Source
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Detailed Project Overview Card */}
                <div
                    className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-14 mb-20 backdrop-blur-sm relative overflow-hidden"
                    data-aos="fade-up"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
                    <h2 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-6 inline-block">Project Overview</h2>
                    <div
                        className="prose prose-invert max-w-none text-gray-300 leading-relaxed text-base md:text-lg font-light space-y-4 [&_strong]:text-white [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-cyan-400 [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2"
                        dangerouslySetInnerHTML={{ __html: project.description }}
                    />
                </div>

                {/* Project Highlights — Portrait Phone Gallery with App Tabs for Mobile, 5-Screen Grid for Web */}
                {isMobile && mobileGallery.length > 0 ? (
                    <div data-aos="fade-up">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                            <div>
                                <p className="text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-2">Play Store Showcase</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-white">
                                    App Screenshots <span className="text-lg font-medium text-gray-400 ml-2">({visibleMobileShots.length} Screens)</span>
                                </h2>
                            </div>

                            {apps.length > 1 && (
                                <div className="flex flex-wrap gap-2.5">
                                    <button
                                        onClick={() => setActiveAppTab('ALL')}
                                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                                            activeAppTab === 'ALL'
                                                ? "bg-cyan-500 border-cyan-500 text-[#030014]"
                                                : "bg-white/5 border-white/10 text-gray-300 hover:border-cyan-500/50"
                                        }`}
                                    >
                                        All Apps ({mobileGallery.length})
                                    </button>
                                    {apps.map((app, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setActiveAppTab(app.name)}
                                            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                                                activeAppTab === app.name
                                                    ? "bg-cyan-500 border-cyan-500 text-[#030014]"
                                                    : "bg-white/5 border-white/10 text-gray-300 hover:border-cyan-500/50"
                                            }`}
                                        >
                                            {app.name} ({app.screenshots?.length || 0})
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                            {visibleMobileShots.map((shot, idx) => (
                                <div
                                    key={`${shot.appName}-${idx}`}
                                    onClick={() => setLightboxImg(shot.url)}
                                    className="group relative rounded-[1.75rem] overflow-hidden border border-white/10 bg-gradient-to-b from-[#0E1322] to-[#080B14] p-3 shadow-2xl cursor-pointer hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1.5"
                                >
                                    <div className="relative aspect-[9/19] w-full rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center">
                                        <img
                                            src={shot.url}
                                            alt={shot.label}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                                            <span className="text-[11px] font-bold text-white line-clamp-1">{shot.appName}</span>
                                            <span className="p-1.5 rounded-full bg-cyan-500 text-[#030014] shrink-0">
                                                <FiMaximize2 size={12} />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : webImages.length > 0 ? (
                    <div data-aos="fade-up">
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <p className="text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-2">Visual Showcase</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-white">
                                    Project Highlights <span className="text-lg font-medium text-gray-400 ml-2">({webImages.length} Screens)</span>
                                </h2>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                            {webImages.map((img, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setLightboxImg(img)}
                                    className={`group relative rounded-[2rem] overflow-hidden border border-white/10 aspect-[16/10] bg-gray-900/50 shadow-2xl cursor-pointer ${
                                        idx === 0 && webImages.length % 2 === 1 ? "md:col-span-2" : ""
                                    }`}
                                    data-aos="fade-up"
                                    data-aos-delay={Math.min(idx * 80, 320)}
                                >
                                    <img
                                        src={img}
                                        alt={`${project.title} Screen ${idx + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
                                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-white border border-white/15">
                                            Screen {idx + 1} of {webImages.length}
                                        </span>
                                        <span className="p-2.5 rounded-full bg-cyan-500 text-[#030014] shadow-lg">
                                            <FiMaximize2 size={16} />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null}

                {/* More Projects in Same Language Section */}
                {relatedProjects.length > 0 && (
                    <div className="mt-24 pt-16 border-t border-white/10" data-aos="fade-up">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                            <div>
                                <p className="text-cyan-400 text-sm font-bold tracking-[0.2em] uppercase mb-2">Explore More</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-white">
                                    More <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-blue-500">{project.projectLanguage}</span> Projects
                                </h2>
                            </div>
                            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors">
                                <span>View All Projects</span>
                                <FiArrowRight />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedProjects.map((item) => (
                                <Link
                                    key={item._id}
                                    to={`/projects/${item._id}`}
                                    className="group bg-[#1B2130] rounded-[2rem] overflow-hidden border border-white/5 hover:border-cyan-500/30 transition-all duration-500 shadow-xl hover:shadow-cyan-500/10 flex flex-col hover:-translate-y-2"
                                >
                                    <div className={`relative h-48 overflow-hidden ${item.isMobileApp ? "bg-gradient-to-br from-[#0B0F19] via-[#13192B] to-[#0B0F19] flex items-center justify-center p-3" : "bg-gray-900"}`}>
                                        {item.apps?.length > 1 && (
                                            <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-500/90 text-white">
                                                {item.apps.length} Apps
                                            </span>
                                        )}
                                        {item.isRecent && (
                                            <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/90 text-[#030014]">
                                                Recent
                                            </span>
                                        )}
                                        <img
                                            src={item.image1}
                                            alt={item.title}
                                            className={item.isMobileApp ? "h-full w-auto max-w-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-105" : "w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"}
                                        />
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-5 flex-grow">
                                            {item.shortDescription || ""}
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <span className="px-3 py-1 text-[11px] font-bold text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20">
                                                {item.projectLanguage}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 group-hover:text-cyan-400 transition-colors">
                                                <span>VIEW DETAILS</span>
                                                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Full-Screen Lightbox Modal */}
            {lightboxImg && (
                <div
                    onClick={() => setLightboxImg(null)}
                    className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                >
                    <button
                        onClick={() => setLightboxImg(null)}
                        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                        aria-label="Close preview"
                    >
                        <FiX size={24} />
                    </button>
                    <img
                        src={lightboxImg}
                        alt="Full preview"
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-full max-h-[90vh] rounded-2xl border border-white/15 shadow-2xl object-contain"
                    />
                </div>
            )}
        </section>
    );
}
