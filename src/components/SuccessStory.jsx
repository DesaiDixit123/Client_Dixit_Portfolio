import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiStar, FiArrowUpRight } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import api from "../api/client";

export default function SuccessStory() {
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        const loadTestimonials = async () => {
            try {
                const res = await api.get("/testimonials");
                if (Array.isArray(res.data?.data)) {
                    setTestimonials(res.data.data);
                }
            } catch (err) {
                console.warn("Unable to load testimonials:", err.message);
            }
        };
        loadTestimonials();
    }, []);

    if (testimonials.length === 0) return null;

    const settings = {
        dots: true,
        infinite: testimonials.length > 3,
        speed: 500,
        slidesToShow: Math.min(3, testimonials.length),
        slidesToScroll: 1,
        autoplay: testimonials.length > 1,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        arrows: false,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: Math.min(2, testimonials.length) } },
            { breakpoint: 768, settings: { slidesToShow: 1 } }
        ]
    };

    return (
        <section className="w-full py-20 bg-[#0B0F19] relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-[#00E5FF] text-[13px] font-bold tracking-[0.25em] uppercase mb-4">Client Reviews</h2>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                        Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Stories</span>
                    </h3>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Real feedback from businesses and founders whose web &amp; mobile platforms I built and launched.
                    </p>
                </div>

                <div className="px-2" data-aos="fade-up" data-aos-delay="200">
                    <Slider {...settings} className="success-slider">
                        {testimonials.map((testimonial, index) => (
                            <div key={testimonial._id || index} className="px-4 py-2 h-full w-full">
                                <div className="bg-[#0B0F19] rounded-2xl p-8 border border-gray-800 hover:border-cyan-500/30 hover:bg-[#151925] transition-all duration-300 relative group flex flex-col h-full min-h-[340px]">
                                    <FaQuoteLeft className="text-4xl text-cyan-500/20 absolute top-6 right-6 group-hover:text-cyan-500/40 transition-colors" />
                                    
                                    <div className="flex items-center justify-between gap-2 mb-5">
                                        <div className="flex gap-1">
                                            {[...Array(testimonial.rating || 5)].map((_, i) => (
                                                <FiStar key={i} className="text-cyan-400 fill-cyan-400" />
                                            ))}
                                        </div>
                                    </div>

                                    {testimonial.projectName && (
                                        <div className="mb-4">
                                            {testimonial.projectId ? (
                                                <Link
                                                    to={`/projects/${testimonial.projectId}`}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold hover:bg-cyan-500 hover:text-[#030014] transition-colors"
                                                >
                                                    <span>Project: {testimonial.projectName}</span>
                                                    <FiArrowUpRight size={13} />
                                                </Link>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold">
                                                    Project: {testimonial.projectName}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <p className="text-gray-300 leading-relaxed mb-8 relative z-10 italic flex-grow text-[15px]">
                                        "{testimonial.content}"
                                    </p>

                                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-800">
                                        {testimonial.image ? (
                                            <img
                                                src={testimonial.image}
                                                alt={testimonial.name}
                                                className="w-12 h-12 rounded-full object-cover border-2 border-cyan-500/30"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border-2 border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold">
                                                {testimonial.name?.charAt(0)?.toUpperCase() || "C"}
                                            </div>
                                        )}
                                        <div>
                                            <h4 className="text-white font-bold">{testimonial.name}</h4>
                                            <p className="text-xs text-gray-400">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}
