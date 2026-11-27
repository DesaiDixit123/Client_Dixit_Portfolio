import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_FULL = "https://res.cloudinary.com/dvappeqip/image/upload/v1795760175/Project-Portfolio/brand/logoFull.png";

export default function SplashScreen({ isVisible, onFinish }) {
    useEffect(() => {
        if (!isVisible) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const timer = setTimeout(() => {
            onFinish();
        }, 2400);

        return () => {
            clearTimeout(timer);
            document.body.style.overflow = prevOverflow;
        };
    }, [isVisible, onFinish]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    key="splash-screen"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030014] overflow-hidden px-6 select-none"
                >
                    {/* Ambient Background Orbs */}
                    <motion.div
                        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-[130px] pointer-events-none"
                    />
                    <motion.div
                        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-purple-600/25 blur-[140px] pointer-events-none"
                    />

                    {/* Center Brand Block */}
                    <div className="relative z-10 flex flex-col items-center">
                        {/* Glow Ring Behind Logo */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="relative flex items-center justify-center mb-8"
                        >
                            <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-purple-600/25 blur-2xl" />
                            <motion.img
                                src={LOGO_FULL}
                                alt="Dixit Desai - Full Stack Developer"
                                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                className="relative h-14 sm:h-20 md:h-24 w-auto object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.35)]"
                            />
                        </motion.div>

                        {/* Animated Progress Track */}
                        <div className="w-56 sm:w-72 h-1.5 rounded-full bg-white/10 overflow-hidden mb-4 border border-white/5">
                            <motion.div
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2.1, ease: [0.4, 0, 0.2, 1] }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                            />
                        </div>

                        {/* Subtle Animated Tagline */}
                        <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35, duration: 0.5 }}
                            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-gray-400"
                        >
                            Web &amp; Mobile App Developer
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
