import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqs = [
    {
        question: "Berapa lama rata-rata pengerjaan sebuah proyek?",
        answer: "Waktu pengerjaan bervariasi bergantung pada skala proyek. Proyek skala kecil hingga menengah umumnya membutuhkan waktu 2 hingga 4 minggu.",
    },
    {
        question: "Bagaimana alur pembayaran dalam proyek?",
        answer: "Pembayaran dilakukan secara bertahap: DP (Down Payment) di awal kesepakatan dan pelunasan setelah proyek selesai disetujui.",
    },
    {
        question: "Apakah tersedia dukungan teknis setelah pengerjaan selesai?",
        answer: "Ya, kami menyediakan dukungan teknis gratis dan pemeliharaan awal selama 30 hari setelah peluncuran.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="FAQ"
            className="px-6 lg:px-8 pt-4 md:pt-8 pb-16 md:pb-20 bg-white relative overflow-hidden"
            ref={ref}
        >
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="mb-16 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
                        FAQ
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                        Pertanyaan Umum
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border-b border-[#f0f2f5] pb-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <button
                                onClick={() =>
                                    setOpenIndex(
                                        openIndex === index ? null : index,
                                    )
                                }
                                className="w-full flex justify-between items-center text-left py-3 text-lg font-medium text-[#1c2a51]"
                            >
                                <span>{faq.question}</span>
                                <span className="text-xl ml-4">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.p
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-[#394867] font-light leading-relaxed pt-2 pb-4"
                                    >
                                        {faq.answer}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
