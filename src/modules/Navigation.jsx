import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { FiMenu, FiX } from "react-icons/fi";
import { usePortfolio } from "../context/PortfolioContext";

const DEFAULT_LOGO_FULL = "https://res.cloudinary.com/dvappeqip/image/upload/v1795760175/Project-Portfolio/brand/logoFull.png";

export default function Navigation() {
    const { profile } = usePortfolio();
    const socials = profile?.socials || {};
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Resume", path: "/resume", },
        { name: "Portfolio", path: "/projects" },
        { name: "Skills", path: "/skills" }, 
        { name: "Services", path: "/services" },
        { name: "Contact", path: "/contact" },
    ];

    const isActive = (path) => {
        if (path === "/") return location.pathname === "/";
        return location.pathname.startsWith(path);
    };

    return (
        <nav
            className={`w-full transition-all duration-300 z-50 ${
                isScrolled ? "fixed top-0 bg-[#0B0F19]/95 backdrop-blur-md shadow-2xl border-b border-gray-800" : "absolute top-0 left-0 bg-[#0B0F19] border-b border-gray-800"
            }`}
        >
            <div className="flex items-center justify-between w-full px-4 md:px-6 lg:px-8 py-4 lg:py-5">
                {/* Left Section: Logo */}
                <NavLink to="/" className="flex items-center group">
                    <img
                        src={profile?.logoFullUrl || DEFAULT_LOGO_FULL}
                        alt="Dixit Desai - Full Stack Developer"
                        className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                </NavLink>

                {/* Right Section: Navigation Links & Socials */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {/* Navigation Links */}
                    <div className="flex items-center gap-6 xl:gap-8">
                        {navLinks.map((link, index) => (
                            link.isExternal ? (
                                <a
                                    key={index}
                                    href={link.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[13px] xl:text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <div key={index} className="relative flex flex-col items-center group">
                                    <NavLink
                                        to={link.path}
                                        className={`text-[13px] xl:text-sm font-semibold transition-all duration-300 pb-1 ${
                                            isActive(link.path) 
                                            ? "text-cyan-400" 
                                            : "text-gray-300 hover:text-white"
                                        }`}
                                    >
                                        {link.name}
                                    </NavLink>
                                    {/* Active Underline */}
                                    <div className={`h-[2px] w-full bg-gradient-to-r from-cyan-400 to-blue-500 absolute bottom-0 transition-transform origin-left duration-300 ${isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                                </div>
                            )
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="h-6 w-[1px] bg-gray-600"></div>

                    {/* Social Icons */}
                    <div className="flex items-center gap-4 lg:gap-5 text-gray-300">
                        {socials.facebook && <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white transition-colors"><FaFacebookF size={15} /></a>}
                        {socials.instagram && <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white transition-colors"><FaInstagram size={16} /></a>}
                        {socials.linkedin && <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><FaLinkedinIn size={15} /></a>}
                        {socials.github && <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><FaGithub size={15} /></a>}
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden flex items-center">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-white p-2 focus:outline-none"
                    >
                        {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div 
                className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0B0F19] border-t border-gray-800 ${
                    isMenuOpen ? "max-h-[500px] opacity-100 py-4" : "max-h-0 opacity-0 py-0"
                }`}
            >
                <div className="flex flex-col px-6 space-y-4">
                    {navLinks.map((link, index) => (
                        link.isExternal ? (
                            <a
                                key={index}
                                href={link.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMenuOpen(false)}
                                className="text-gray-300 hover:text-white text-base font-medium"
                            >
                                {link.name}
                            </a>
                        ) : (
                            <NavLink
                                key={index}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-base font-medium transition-colors ${
                                    isActive(link.path) ? "text-cyan-400" : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    {isActive(link.path) && <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></span>}
                                    {link.name}
                                </div>
                            </NavLink>
                        )
                    ))}
                    
                    {/* Mobile Socials */}
                    <div className="flex items-center gap-6 pt-6 border-t border-gray-800 text-gray-400">
                        {socials.facebook && <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white"><FaFacebookF size={18} /></a>}
                        {socials.instagram && <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white"><FaInstagram size={19} /></a>}
                        {socials.linkedin && <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><FaLinkedinIn size={18} /></a>}
                        {socials.github && <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white"><FaGithub size={18} /></a>}
                    </div>
                </div>
            </div>
        </nav>
    );
}
