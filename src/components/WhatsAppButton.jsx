import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";

export default function WhatsAppButton() {
  const { profile } = usePortfolio();
  const rawPhone = profile?.contact?.phone || "+91 9737080195";
  const digits = rawPhone.replace(/\D/g, "");
  const message = encodeURIComponent("Hi Dixit, I visited your portfolio and would like to discuss a project!");
  const href = `https://wa.me/${digits}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-[0_10px_30px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95 transition-all duration-300"
    >
      <FaWhatsapp size={22} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
