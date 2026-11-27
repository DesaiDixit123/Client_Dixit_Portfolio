import { useState, useEffect } from "react";
import AOS from "aos";

const DEFAULT_PORTRAIT = "https://res.cloudinary.com/dvappeqip/image/upload/v1795760174/Project-Portfolio/brand/portrait.png";
import "aos/dist/aos.css";
import { NavLink } from "react-router-dom";
import { FiTrendingUp, FiBriefcase, FiCheckCircle, FiUsers, FiArrowRight } from "react-icons/fi";
import { usePortfolio } from "../context/PortfolioContext";
import useSEO from "../hooks/useSEO";

import Projects from "./Projects";
import Skills from "./Skills";
import Services from "./Services";
import Stats from "./Stats";
import SuccessStory from "./SuccessStory";
import ContactUs from "./ContactUs";

export default function Home() {
    useSEO({
        title: "Dixit Desai | Full Stack & Flutter Mobile App Developer",
        description:
            "Portfolio of Dixit Desai — Full Stack Web & Mobile App Developer in Ahmedabad specializing in MERN Stack, PHP Laravel, CodeIgniter, Python Django, Flutter, React Native, Custom Software, CRM, ERP & CMS.",
        canonicalPath: "/",
    });

    return (
        <div className="bg-[#030014] flex flex-col w-full overflow-hidden">
            <BackgroundHome />
            <Stats />
            <Skills />
            <Projects />
            <Services />
            <SuccessStory />
            <ContactUs />
        </div>
    );
}

export const BackgroundHome = () => {
    const { profile, stats } = usePortfolio();
    const [titleIndex, setTitleIndex] = useState(0);

    const roles = profile?.roles?.length
        ? profile.roles
        : [
              {
                  title: "Full Stack Developer",
                  description:
                      "Mastering the complete development lifecycle from database design and backend APIs to polished frontend interfaces.",
              },
          ];

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    useEffect(() => {
        setTitleIndex(0);
        const interval = setInterval(() => {
            setTitleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [roles.length]);

    const currentRole = roles[titleIndex % roles.length] || roles[0];
    const portraitSrc = profile?.portraitUrl || DEFAULT_PORTRAIT;
    const display = stats?.display || {};

    return (
        <div className="relative min-h-screen w-full flex items-center bg-[#030014] overflow-hidden px-4 sm:px-8 lg:px-20 py-20 lg:py-0">
            {/* Animated Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full filter blur-[120px] opacity-60 z-0 pointer-events-none float-anim-1" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/20 rounded-full filter blur-[150px] opacity-60 z-0 pointer-events-none float-anim-2" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 w-full mt-10 lg:mt-0">
                {/* Left Content */}
                <div className="flex flex-col space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1 items-center lg:items-start tracking-wide">
                    <div className="space-y-2 lg:space-y-4 w-full">
                        <h1 data-aos="fade-right" data-aos-delay="200" className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
                            I'm <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                                {profile?.name || "Dixit Desai"}
                            </span>
                        </h1>
                        <div data-aos="fade-right" data-aos-delay="400" className="h-10 md:h-16 flex items-center justify-center lg:justify-start">
                            <h2
                                key={titleIndex}
                                className="text-xl md:text-3xl lg:text-4xl font-semibold text-gray-300 animate-[fade-in-up_0.5s_ease-out_forwards]"
                            >
                                {currentRole.title}
                            </h2>
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="600" className="min-h-[110px] sm:min-h-[100px] flex items-start">
                        <p
                            key={`desc-${titleIndex}`}
                            className="text-sm md:text-base text-gray-400 max-w-xl leading-relaxed animate-[fade-in-up_0.5s_ease-out_forwards]"
                        >
                            {currentRole.description}
                        </p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="800" className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center lg:justify-start">
                        <NavLink to="/projects" className="w-full sm:w-auto">
                            <button className="w-full sm:w-auto px-10 py-3.5 bg-[#9A9ECC] hover:bg-[#8A8EBB] text-[#030014] font-bold rounded-full transition-all duration-300 hover:-translate-y-1 flex items-center justify-center">
                                <span>View My Work</span>
                            </button>
                        </NavLink>

                        <NavLink to="/contact" className="w-full sm:w-auto">
                            <button className="group w-full sm:w-auto px-10 py-3.5 bg-transparent border-2 border-[#9A9ECC] hover:bg-[#9A9ECC]/10 text-[#9A9ECC] font-bold rounded-full transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
                                <span>Contact Me</span>
                                <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
                            </button>
                        </NavLink>
                    </div>
                </div>

                {/* Right Image Container */}
                <div data-aos="zoom-in-left" data-aos-duration="1200" className="relative order-1 lg:order-2 flex justify-center lg:justify-end mt-10 lg:mt-0">
                    <div className="relative w-[280px] h-[360px] sm:w-[380px] sm:h-[480px] lg:w-[420px] lg:h-[520px] group perspective-1000">
                        {/* Glow Behind Image */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 blur-3xl rounded-[3rem] transition-all duration-500" />

                        {/* Main Image Card */}
                        <div className="absolute inset-0 rounded-[3rem] overflow-hidden border border-cyan-400/20 bg-[#0B0F19] shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(6,182,212,0.12)] z-10 transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
                            <img
                                src={portraitSrc}
                                alt={profile?.name || "Dixit Desai"}
                                className="w-full h-full object-cover object-top transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/75 via-transparent to-[#030014]/15 pointer-events-none" />
                        </div>

                        {/* Floating Dynamic Stats */}
                        <div className="absolute top-6 -right-3 sm:-right-8 lg:-right-12 z-20 bg-[#0B0F19]/90 border border-white/15 backdrop-blur-xl px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.55)] ring-1 ring-cyan-400/15 flex items-center gap-3 float-anim-1">
                            <div className="bg-cyan-500/15 border border-cyan-400/25 p-2 sm:p-2.5 rounded-xl text-cyan-400">
                                <FiTrendingUp className="text-base sm:text-lg" />
                            </div>
                            <div>
                                <p className="text-[10px] sm:text-xs text-gray-300 font-medium leading-tight">Success Rate</p>
                                <p className="text-sm sm:text-base font-bold text-white leading-tight mt-0.5">{display.successRate || "99%"}</p>
                            </div>
                        </div>

                        <div className="absolute bottom-20 -left-3 sm:-left-8 lg:-left-14 z-20 bg-[#0B0F19]/90 border border-white/15 backdrop-blur-xl px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.55)] ring-1 ring-purple-400/15 flex items-center gap-3 float-anim-2">
                            <div className="bg-purple-500/15 border border-purple-400/25 p-2 sm:p-2.5 rounded-xl text-purple-400">
                                <FiCheckCircle className="text-base sm:text-lg" />
                            </div>
                            <div>
                                <p className="text-[10px] sm:text-xs text-gray-300 font-medium leading-tight">Projects Done</p>
                                <p className="text-sm sm:text-base font-bold text-white leading-tight mt-0.5">{display.projectsCompleted || "50+"}</p>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 right-2 sm:right-4 lg:-right-4 z-20 bg-[#0B0F19]/90 border border-white/15 backdrop-blur-xl px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.55)] ring-1 ring-blue-400/15 flex items-center gap-3 float-anim-3">
                            <div className="bg-blue-500/15 border border-blue-400/25 p-2 sm:p-2.5 rounded-xl text-blue-400">
                                <FiUsers className="text-base sm:text-lg" />
                            </div>
                            <div>
                                <p className="text-[10px] sm:text-xs text-gray-300 font-medium leading-tight">Happy Clients</p>
                                <p className="text-sm sm:text-base font-bold text-white leading-tight mt-0.5">{display.happyClients || "40+"}</p>
                            </div>
                        </div>

                        <div className="absolute top-24 sm:top-28 -left-3 sm:-left-8 lg:-left-16 z-20 bg-[#0B0F19]/90 border border-white/15 backdrop-blur-xl px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.55)] ring-1 ring-pink-400/15 flex items-center gap-3 float-anim-4">
                            <div className="bg-pink-500/15 border border-pink-400/25 p-2 sm:p-2.5 rounded-xl text-pink-400">
                                <FiBriefcase className="text-base sm:text-lg" />
                            </div>
                            <div>
                                <p className="text-[10px] sm:text-xs text-gray-300 font-medium leading-tight">Experience</p>
                                <p className="text-sm sm:text-base font-bold text-white leading-tight mt-0.5">{display.yearsExperience || "2.5+"} Years</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
