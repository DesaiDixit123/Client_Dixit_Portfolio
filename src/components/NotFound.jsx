import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import useSEO from "../hooks/useSEO";

export default function NotFound() {
  useSEO({ title: "404 — Page Not Found | Dixit Desai", noIndex: true, canonicalPath: "/404" });

  return (
    <section className="min-h-screen bg-[#030014] flex flex-col items-center justify-center text-center px-6 py-24 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-lg">
        <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.35em] mb-4">Error 404</p>
        <h1 className="text-6xl sm:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-4">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 text-sm sm:text-base mb-8 leading-relaxed">
          The page you are looking for might have been moved or does not exist. Let's get you back to the portfolio.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-cyan-500/25"
          >
            <FiHome /> Back to Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 font-bold text-sm transition-all"
          >
            <FiArrowLeft /> View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
