import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
    {
        quote: "Projectly berhasil menerjemahkan ide rumit kami menjadi ekosistem digital yang sangat simpel dan nyaman digunakan.",
        author: "Azka",
        role: "Founder, Kala Studio",
    },
    {
        quote: "Proses kerja sangat transparan, komunikatif, dan hasil pengerjaan selalu melebihi ekspektasi tim kami.",
        author: "Anggito",
        role: "Product Lead, Rupa Marketplace",
    },
];

export default function Testimonial() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="Testimonial"
            className="px-6 lg:px-8 pt-4 md:pt-8 pb-16 md:pb-20 bg-white relative overflow-hidden"
            ref={ref}
        >
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
                        Testimonial
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                        Kata mereka yang pernah
                        <br />
                        bekerja bersama kami.
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            className="p-8 rounded-2xl bg-white border border-[#e8eaef] flex flex-col justify-between"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <p className="text-lg text-[#394867] font-light leading-relaxed mb-8 italic">
                                "{item.quote}"
                            </p>
                            <div>
                                <h4 className="font-medium text-[#1c2a51]">
                                    {item.author}
                                </h4>
                                <p className="text-sm text-[#9ba4b4]">
                                    {item.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
