import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaDocker, FaGitAlt, FaCode, FaMobileAlt } from 'react-icons/fa';
import { SiTailwindcss, SiDjango, SiMongodb, SiTypescript, SiNextdotjs, SiJavascript, SiFlutter, SiLaravel, SiCodeigniter } from 'react-icons/si';
import api from "../api/client";
import fallbackSkillsData from "../data/skills.json";
import useSEO from "../hooks/useSEO";

const IconComponent = ({ name, color }) => {
    const icons = {
        FaReact: <FaReact className={!color ? "text-3xl text-cyan-400" : ""} style={{ color }} />,
        FaNodeJs: <FaNodeJs className={!color ? "text-3xl text-green-500" : ""} style={{ color }} />,
        FaPython: <FaPython style={{ color }} />,
        FaDatabase: <FaDatabase className={!color ? "text-3xl text-purple-500" : ""} style={{ color }} />,
        FaDocker: <FaDocker style={{ color }} />,
        FaGitAlt: <FaGitAlt style={{ color }} />,
        FaMobileAlt: <FaMobileAlt style={{ color }} />,
        FaCode: <FaCode style={{ color: color || "#06B6D4" }} />,
        SiTailwindcss: <SiTailwindcss style={{ color }} />,
        SiDjango: <SiDjango style={{ color }} />,
        SiMongodb: <SiMongodb style={{ color }} />,
        SiTypescript: <SiTypescript style={{ color }} />,
        SiNextdotjs: <SiNextdotjs style={{ color }} />,
        SiJavascript: <SiJavascript style={{ color }} />,
        SiFlutter: <SiFlutter style={{ color: color || "#02569B" }} />,
        SiLaravel: <SiLaravel style={{ color: color || "#FF2D20" }} />,
        SiCodeigniter: <SiCodeigniter style={{ color: color || "#EF4223" }} />,
        ExpressIcon: <div className="font-bold text-gray-400">ex</div>,
        RestIcon: <div className="font-bold text-blue-400">{'{ }'}</div>,
        AwsIcon: <div className="font-bold text-[#FF9900]">AWS</div>,
    };
    return icons[name] || <FaCode style={{ color: color || "#06B6D4" }} />;
};

export default function Skills() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    useSEO(
        !isHomePage
            ? {
                  title: "Technical Skills & Tech Stack | Dixit Desai",
                  description:
                      "Full-stack & mobile technical skills of Dixit Desai: React, Next.js, Flutter, React Native, PHP Laravel, CodeIgniter, Node.js, Python Django, MongoDB, MySQL & AWS.",
                  canonicalPath: "/skills",
              }
            : {}
    );
    const [categories, setCategories] = useState(fallbackSkillsData.skillCategories);

    useEffect(() => {
        const loadSkills = async () => {
            try {
                const res = await api.get("/skills");
                if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
                    setCategories(res.data.data);
                }
            } catch (err) {
                console.warn("Using fallback skills:", err.message);
            }
        };
        loadSkills();
    }, []);

    const skillCategories = categories.map((category) => ({
        ...category,
        title: category.title || category.category,
        iconEl: <IconComponent name={category.icon} color={category.color} />,
        skills: (category.skills || []).map((skill) =>
            typeof skill === "string"
                ? { name: skill, level: 85, iconEl: <IconComponent name="FaCode" color="#06B6D4" /> }
                : { ...skill, iconEl: <IconComponent name={skill.icon} color={skill.color} /> }
        ),
    }));

    const displaySkills = skillCategories.flatMap((cat) =>
        cat.skills.map((s) => ({ name: s.name, level: s.level || 85 }))
    );

    return (
        <section className={`w-full relative z-10 overflow-hidden ${isHomePage ? "py-20 bg-[#030014]" : "pt-32 pb-20 bg-[#030014]"}`}>
            {isHomePage ? (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-[#00E5FF] text-[13px] font-bold tracking-[0.25em] uppercase mb-4">
                            Professional Toolkit
                        </h2>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Skills</span>
                        </h3>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                            A comprehensive toolkit that enables me to build robust, scalable, and high-performance applications from the ground up.
                        </p>
                    </div>

                    <div className={`grid gap-8 ${skillCategories.length === 4 ? "md:grid-cols-2" : "lg:grid-cols-3 md:grid-cols-1"}`}>
                        {skillCategories.map((category, idx) => (
                            <div
                                key={category._id || idx}
                                className="bg-[#0B0F19] rounded-2xl p-8 border border-gray-800 hover:border-cyan-500/30 transition-all duration-300 relative group overflow-hidden"
                                data-aos="fade-up"
                                data-aos-delay={idx * 150}
                            >
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500" />
                                <div className="flex items-center gap-4 mb-8 relative z-10">
                                    <div className="p-3 bg-white/[0.03] rounded-xl border border-white/[0.05] text-2xl">
                                        {category.iconEl}
                                    </div>
                                    <h4 className="text-xl font-bold text-white">{category.title}</h4>
                                </div>
                                <div className="grid grid-cols-2 gap-4 relative z-10">
                                    {category.skills.map((skill, sIdx) => (
                                        <div key={sIdx} className="flex items-center gap-3 p-3 rounded-lg bg-[#151925] border border-gray-800/50 hover:bg-white/[0.05] hover:border-cyan-500/30 transition-colors">
                                            <div className="text-xl">{skill.iconEl}</div>
                                            <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="mb-16" data-aos="fade-up">
                        <p className="text-cyan-400 text-[13px] font-bold tracking-[0.25em] uppercase mb-4 text-center">PROFESSIONAL TOOLKIT</p>
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 text-center">
                            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Skills</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                        {displaySkills.map((skill, index) => (
                            <SkillRing key={`${skill.name}-${index}`} skill={skill} index={index} />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

const SkillRing = ({ skill, index }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (skill.level / 100) * circumference;

    return (
        <div
            className="bg-[#0B0F19] rounded-[2rem] p-10 shadow-2xl border border-gray-800 hover:border-cyan-500/30 transition-all duration-500 group"
            data-aos="fade-up"
            data-aos-delay={Math.min(index * 60, 400)}
        >
            <h3 className="text-xl font-bold text-white mb-8 tracking-wide uppercase">{skill.name}</h3>
            <div className="relative w-40 h-40 flex items-center justify-center mx-auto">
                <svg className="w-full h-full -rotate-90">
                    <defs>
                        <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#00E5FF" />
                            <stop offset="100%" stopColor="#3B82F6" />
                        </linearGradient>
                    </defs>
                    <circle cx="80" cy="80" r={radius} className="stroke-gray-800/50 fill-none stroke-[8]" />
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke={`url(#gradient-${index})`}
                        className="fill-none stroke-[8] transition-all duration-1000 ease-out"
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset: offset,
                            strokeLinecap: 'round'
                        }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-white">
                        {skill.level}
                        <span className="text-xl align-top ml-0.5 text-cyan-400">%</span>
                    </span>
                </div>
            </div>
        </div>
    );
};
