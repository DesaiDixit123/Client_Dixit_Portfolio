import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";

const DEFAULT_LOGO_ICON = "https://res.cloudinary.com/dvappeqip/image/upload/v1795760176/Project-Portfolio/brand/logoIcon.png";

export default function Footer() {
    const { profile } = usePortfolio();
    const socials = profile?.socials || {};

    return (
        <footer className="w-full bg-[#1E2336] py-5">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Brand & Copyright */}
                <div className="flex items-center gap-3">
                    <img src={profile?.logoIconUrl || DEFAULT_LOGO_ICON} alt={profile?.name || "Dixit Desai"} className="h-7 w-7 object-contain" />
                    <p className="text-white font-medium text-[15px]">
                        © {new Date().getFullYear()} All Rights Reserved by <span className="text-[#8B92A5]">{profile?.name || "Dixit Desai"}</span>
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-6">
                    {socials.facebook && (
                        <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white hover:text-cyan-400 transition-colors">
                            <FaFacebook size={19} />
                        </a>
                    )}
                    {socials.instagram && (
                        <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white hover:text-cyan-400 transition-colors">
                            <FaInstagram size={19} />
                        </a>
                    )}
                    {socials.linkedin && (
                        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white hover:text-cyan-400 transition-colors">
                            <FaLinkedin size={19} />
                        </a>
                    )}
                    {socials.github && (
                        <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white hover:text-cyan-400 transition-colors">
                            <FaGithub size={19} />
                        </a>
                    )}
                </div>

            </div>
        </footer>
    );
}
