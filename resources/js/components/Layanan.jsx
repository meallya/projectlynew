import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
    {
        title: "Desain Kreatif",
        description:
            "Membuat kebutuhan visual seperti flyer, pamflet, brosur, poster, dan desain lainnya yang menarik, informatif, serta sesuai dengan identitas yang ingin disampaikan.",
        details: "Visual menarik, pesan tersampaikan",
    },
    {
        title: "Pengembangan",
        description:
            "Membangun website, aplikasi, dan sistem digital yang fungsional dengan struktur yang rapi, performa yang optimal, dan mudah dikembangkan.",
        details: "Teknologi modern, solusi efektif",
    },
    {
        title: "Dokumen & Data",
        description:
            "Membantu mengelola kebutuhan dokumen, presentasi, pengolahan data, dan administrasi digital agar lebih terstruktur dan profesional.",
        details: "Rapi, terstruktur, profesional",
    },
];

const toolsLanguages = [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "Python",
    "React",
    "Next.js",
    "Laravel",
    "Tailwind CSS",
    "Git",
];

const softwareApps = [
    "Figma",
    "Canva",
    "VSCode",
    "Postman",
    "XAMPP",
    "DBgate",
    "NetBeans",
    "GitHub",
    "Microsoft Office",
    "Excel",
    "PowerPoint",
    "Google Docs",
    "Google Spreadsheets",
    "Mikrotik",
    "Cisco Packet Tracer",
];

export default function Layanan() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "0px" });

    return (
        <section
            id="Layanan"
            className="px-6 lg:px-8 pt-4 md:pt-8 pb-16 md:pb-20 bg-white relative overflow-hidden"
            ref={ref}
        >
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
                        What We Use
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                        Tools & software
                        <br />
                        yang kami pakai.
                    </h2>
                </motion.div>

                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-2 uppercase tracking-widest font-medium">
                        Tools & Languages
                    </p>
                    <p className="text-sm text-[#9ba4b4] mb-6 font-light">
                        Bahasa pemrograman dan tools development yang kami
                        gunakan sehari-hari.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {toolsLanguages.map((tool, index) => (
                            <motion.span
                                key={tool}
                                className="px-5 py-2.5 rounded-full border border-[#e5e8ec] text-sm text-[#394867] font-light hover:border-[#1c2a51] hover:text-[#1c2a51] transition-all duration-300 cursor-default"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={
                                    isInView ? { opacity: 1, scale: 1 } : {}
                                }
                                transition={{
                                    duration: 0.3,
                                    delay: 0.3 + index * 0.05,
                                }}
                                whileHover={{ y: -2 }}
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-2 uppercase tracking-widest font-medium">
                        Software & Applications
                    </p>
                    <p className="text-sm text-[#9ba4b4] mb-6 font-light">
                        Aplikasi dan software pendukung untuk menjamin hasil
                        maksimal di setiap project.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {softwareApps.map((app, index) => (
                            <motion.span
                                key={app}
                                className="px-5 py-2.5 rounded-full border border-[#e5e8ec] text-sm text-[#394867] font-light hover:border-[#1c2a51] hover:text-[#1c2a51] transition-all duration-300 cursor-default"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={
                                    isInView ? { opacity: 1, scale: 1 } : {}
                                }
                                transition={{
                                    duration: 0.3,
                                    delay: 0.5 + index * 0.05,
                                }}
                                whileHover={{ y: -2 }}
                            >
                                {app}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                <div>
                    <motion.div
                        className="mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <p className="text-sm text-[#9ba4b4] uppercase tracking-[0.2em] font-medium">
                            Our Focus
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className="group p-8 rounded-3xl hover:bg-[#fafbfc] transition-colors duration-300"
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.7 + index * 0.15,
                                }}
                                whileHover={{ y: -5 }}
                            >
                                <motion.div
                                    className="w-12 h-12 rounded-full border-2 border-[#e5e8ec] flex items-center justify-center mb-6 group-hover:border-[#1c2a51] transition-colors"
                                    whileHover={{ rotate: 180 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="w-2 h-2 rounded-full bg-[#1c2a51]" />
                                </motion.div>

                                <h3 className="text-2xl font-medium mb-4 tracking-tight">
                                    {service.title}
                                </h3>
                                <p className="text-[#394867] leading-relaxed mb-6 font-light">
                                    {service.description}
                                </p>
                                <div className="border-t border-[#f0f2f5] pt-4">
                                    <p className="text-sm text-[#9ba4b4] font-light">
                                        {service.details}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
