import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Kontak from "./Kontak";

const menuItems = [
    { id: "Home", label: "Home" },
    { id: "Aboutus", label: "Tentang" },
    { id: "Layanan", label: "Layanan" },
    { id: "Harga", label: "Harga" },
    { id: "Testimonial", label: "Testimonial" },
    { id: "FAQ", label: "FAQ" },
];

// Ubah props setActiveSection menjadi onNavClick
export default function Navbar({ activeSection, onNavClick }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow =
            isMobileMenuOpen || isContactOpen ? "hidden" : "unset";
    }, [isMobileMenuOpen, isContactOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Fungsi lokal saat Navbar diklik
    const handleLocalNavClick = (id) => {
        setIsMobileMenuOpen(false);
        onNavClick(id); // Teruskan perintah klik ke Projectly.jsx
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    isScrolled || activeSection !== "Home"
                        ? "bg-white/80 backdrop-blur-md border-b border-[#e8eaef] py-4 shadow-sm"
                        : "bg-transparent py-6"
                }`}
            >
                <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
                    <button
                        onClick={() => handleLocalNavClick("Home")}
                        className="flex items-center gap-2 focus:outline-none"
                    >
                        {/* <img
                            src="/images/logo1.png"
                            alt="Projectly Logo"
                            className="h-8 w-auto object-contain"
                        /> */}
                        <span className="text-2xl font-serif font-bold tracking-tight text-[#1c2a51] lowercase">
                            projectly
                        </span>
                    </button>

                    <nav className="hidden md:flex items-center gap-1 bg-[#f4f5f7] p-1.5 rounded-full border border-[#e8eaef] relative">
                        {menuItems.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleLocalNavClick(item.id)}
                                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none ${
                                        isActive
                                            ? "text-[#1c2a51]"
                                            : "text-[#9ba4b4] hover:text-[#394867]"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavbarIndicator"
                                            className="absolute inset-0 bg-white rounded-full shadow-sm"
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30,
                                            }}
                                        />
                                    )}
                                    <span className="relative z-10">
                                        {item.label}
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    <div className="hidden md:block">
                        <button
                            onClick={() => setIsContactOpen(true)}
                            className="px-5 py-2.5 rounded-full bg-[#1c2a51] text-white text-sm font-medium hover:bg-[#394867] transition-all shadow-sm"
                        >
                            Kontak Kami
                        </button>
                    </div>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-[#1c2a51] focus:outline-none"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={
                                    isMobileMenuOpen
                                        ? "M6 18L18 6M6 6l12 12"
                                        : "M4 6h16M4 12h16M4 18h16"
                                }
                            />
                        </svg>
                    </button>
                </div>

                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="md:hidden fixed inset-x-0 top-[73px] bg-white border-b border-[#e8eaef] px-6 py-8 shadow-xl"
                        >
                            <div className="flex flex-col space-y-4">
                                {menuItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() =>
                                            handleLocalNavClick(item.id)
                                        }
                                        className={`text-left text-lg font-medium py-2 transition-all ${
                                            activeSection === item.id
                                                ? "text-[#1c2a51] pl-3 border-l-2 border-[#1c2a51]"
                                                : "text-[#9ba4b4]"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                                <div className="pt-4 border-t border-[#e8eaef]">
                                    <button
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            setIsContactOpen(true);
                                        }}
                                        className="w-full py-3 rounded-xl bg-[#1c2a51] text-white font-medium text-center"
                                    >
                                        Kontak Kami
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <Kontak
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
            />
        </>
    );
}
