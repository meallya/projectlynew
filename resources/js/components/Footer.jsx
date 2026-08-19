import React from "react";
import { motion } from "framer-motion";

const contactLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/projectly.team/",
    },
    {
        name: "WhatsApp",
        href: "https://wa.me/6281927134721",
    },
    {
        name: "Email",
        href: "mailto:projectly77@gmail.com",
        label: "Send an email",
    },
];

export default function Footer() {
    return (
        <footer className="px-6 lg:px-8 py-12 border-t border-[#f0f2f5]">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <motion.div
                        className="flex items-center gap-3"
                        whileHover={{ scale: 1.02 }}
                    >
                        <img
                            src="/images/logo1.png"
                            alt="Projectly"
                            className="h-8 w-auto"
                        />
                    </motion.div>

                    <div className="flex gap-8 text-sm text-[#9ba4b4]">
                        {contactLinks.map((link) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                className="hover:text-[#1c2a51] transition-colors"
                                whileHover={{ y: -2 }}
                                aria-label={link.label}
                            >
                                {link.name}
                            </motion.a>
                        ))}
                    </div>

                    <motion.p
                        className="text-sm text-[#9ba4b4]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        © 2026 — A small Business.
                    </motion.p>
                </div>
            </div>
        </footer>
    );
}
