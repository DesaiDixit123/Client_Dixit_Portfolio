import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
import { FiMonitor, FiServer, FiLayers, FiActivity, FiDatabase, FiLock, FiSmartphone, FiCode, FiCpu, FiUsers, FiGrid, FiEdit3 } from 'react-icons/fi';
import api from "../api/client";
import fallbackServices from "../data/services.json";
import useSEO from "../hooks/useSEO";

const iconMap = {
    FiMonitor: <FiMonitor className="text-4xl text-cyan-400" />,
    FiServer: <FiServer className="text-4xl text-blue-500" />,
    FiLayers: <FiLayers className="text-4xl text-purple-500" />,
    FiDatabase: <FiDatabase className="text-4xl text-green-400" />,
    FiActivity: <FiActivity className="text-4xl text-yellow-400" />,
    FiLock: <FiLock className="text-4xl text-red-500" />,
    FiSmartphone: <FiSmartphone className="text-4xl text-pink-400" />,
    FiCode: <FiCode className="text-4xl text-cyan-400" />,
    FiCpu: <FiCpu className="text-4xl text-indigo-400" />,
    FiUsers: <FiUsers className="text-4xl text-emerald-400" />,
    FiGrid: <FiGrid className="text-4xl text-amber-400" />,
    FiEdit3: <FiEdit3 className="text-4xl text-violet-400" />,
};

export default function Services({ isEmbedded = false }) {
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    useSEO(
        !isHomePage
            ? {
                  title: "Services — Web, Mobile, Custom Software, CRM, ERP & CMS | Dixit Desai",
                  description:
                      "Hire Dixit Desai for Frontend, Backend, Flutter/React Native Mobile Apps, Custom Software Development, CRM, ERP, CMS, and API Integration services.",
                  canonicalPath: "/services",
              }
            : {}
    );
    const [servicesRaw, setServicesRaw] = useState(fallbackServices);

    useEffect(() => {
        const loadServices = async () => {
            try {
                const res = await api.get("/services");
                if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
                    setServicesRaw(res.data.data);
                }
            } catch (err) {
                console.warn("Using fallback services:", err.message);
            }
        };
        loadServices();
    }, []);

    const services = servicesRaw.map((service) => ({
        ...service,
        features: service.features || service.points || [],
        iconEl: iconMap[service.icon] || <FiMonitor className="text-4xl text-cyan-400" />,
    }));

    const content = (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16" data-aos="fade-up">
                <h2 className="text-[#00E5FF] text-[13px] font-bold tracking-[0.25em] uppercase mb-4">
                    What I Do
                </h2>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                    My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Services</span>
                </h3>
                {isHomePage && (
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Comprehensive technical solutions designed to transform your ideas into powerful, market-ready digital products.
                    </p>
                )}
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-1 gap-8">
                {(isHomePage ? services.slice(0, 7) : services).map((service, index) => (
                    <div
                        key={service._id || index}
                        className="group bg-[#151925] border border-gray-800 rounded-3xl p-8 hover:bg-[#1a1f2e] hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-2 flex flex-col"
                        data-aos="fade-up"
                        data-aos-delay={index * 150}
                    >
                        <div className="mb-6 p-4 bg-white/[0.02] rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                            {service.iconEl}
                        </div>

                        <h4 className="text-2xl font-bold text-white mb-4">{service.title}</h4>

                        <p className="text-gray-400 leading-relaxed mb-8 flex-grow">{service.description}</p>

                        <ul className="space-y-3">
                            {service.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                                    <div className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );

    if (isEmbedded) return content;

    return (
        <section className={`w-full relative z-10 overflow-hidden ${isHomePage ? "py-20 bg-[#030014]" : "pt-32 pb-20 bg-[#030014]"}`}>
            {!isHomePage && (
                <>
                    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full filter blur-[120px] opacity-40 z-0 pointer-events-none" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full filter blur-[150px] opacity-40 z-0 pointer-events-none" />
                </>
            )}
            {content}
        </section>
    );
}
