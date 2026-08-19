import React from "react";
import { motion } from "framer-motion";

export default function Home() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    const scrollToCTA = () => {
        const ctaSection = document.getElementById("cta");
        if (ctaSection) {
            ctaSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToPortfolio = () => {
        const portfolioSection = document.getElementById("work");
        if (portfolioSection) {
            portfolioSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section
            id="Home"
            className="relative px-6 lg:px-8 pt-10 md:pt-16 pb-16 md:pb-24 overflow-hidden"
        >
            <motion.div
                className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full border border-[#f0f2f5] opacity-50"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.5 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            />
            <motion.div
                className="absolute top-20 right-20 w-32 h-32 rounded-full border-2 border-[#f0f2f5] opacity-70"
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{
                    scale: { duration: 1, ease: "easeOut", delay: 0.5 },
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                }}
            />
            <motion.div
                className="absolute bottom-10 left-10 w-24 h-24 rounded-full border border-[#e5e8ec] opacity-40"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 0.4 }}
                transition={{ duration: 1, delay: 0.8 }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    className="max-w-3xl"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p
                        variants={itemVariants}
                        className="text-sm text-[#9ba4b4] mb-8 uppercase tracking-[0.2em] font-medium"
                    >
                        Projectly
                    </motion.p>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-light leading-[1.1] mb-6 tracking-tight"
                    >
                        Tim Kecil
                        <br />
                        Fokus Pada Kualitas.
                        <br />
                        Hasil Yang Bermakna.
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg text-[#394867] max-w-xl mb-12 leading-relaxed font-light"
                    >
                        Projectly membantu mewujudkan kebutuhan desain dan
                        teknologi informasi melalui solusi yang kreatif,
                        fungsional, dan sesuai dengan kebutuhan setiap klien.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <motion.button
                            onClick={scrollToCTA}
                            className="bg-[#1c2a51] text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-[#394867] transition-colors w-fit"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Mulai Projectmu
                        </motion.button>
                        <motion.button
                            onClick={scrollToPortfolio}
                            className="border border-[#d1d5db] text-[#1c2a51] px-8 py-4 rounded-full text-sm font-medium hover:border-[#1c2a51] transition-colors w-fit"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Lihat Portfolio
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
