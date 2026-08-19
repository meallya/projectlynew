import React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";

const plans = [
    {
        name: "Basic",
        subtitle: "Tugas Akademik",
        img: "/images/1.jpg",
        highlighted: false,
    },
    {
        name: "Standard",
        subtitle: "Design Canva",
        img: "/images/2.jpg",
        highlighted: false,
    },
    {
        name: "Advanced",
        subtitle: "IT Software & Networking",
        img: "/images/3.jpg",
        highlighted: false,
    },
];

const policies = [
    {
        title: "Revisi & Deadline",
        description:
            "Revisi minor (format & typo) gratis 1x. Revisi besar dan deadline mepet dikenakan biaya tambahan 20–50%.",
    },
    {
        title: "Konsultasi Gratis",
        description:
            "Konsultasi untuk menyesuaikan kebutuhan dan harga. Hubungi via WhatsApp, DM, atau Email.",
    },
    {
        title: "Jam Online",
        description:
            "Online 06.00 pagi hingga 00.00 malam. Respon cepat & fleksibel — siap membantu kapanpun.",
    },
];

export default function Harga() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [selectedImageSrc, setSelectedImageSrc] = React.useState("");

    const openModal = (imageSrc) => {
        setSelectedImageSrc(imageSrc);
        setIsModalOpen(true);
        document.body.style.overflow = "hidden"; // Disable scrolling
    };

    const closeModal = () => {
        setIsModalOpen(false);
        document.body.style.overflow = "visible"; // Re-enable scrolling
    };

    return (
        <section
            id="Harga"
            className="px-6 lg:px-8 pt-4 md:pt-8 pb-16 md:pb-20 bg-white relative overflow-hidden"
            ref={ref}
        >
            {/* Decorative circles */}
            <motion.div
                className="absolute right-0 top-20 w-48 h-48 rounded-full border border-[#e5e8ec] opacity-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    className="mb-10 md:mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-sm text-[#9ba4b4] mb-4 uppercase tracking-[0.2em] font-medium">
                        Our Offerings
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                        Layanan & biaya
                        <br />
                        yang transparan.
                    </h2>
                    <p className="text-sm text-[#9ba4b4] mt-4 font-light">
                        Harga estimasi. Kami akan sampaikan biaya pasti setelah
                        diskusi singkat.
                    </p>
                </motion.div>

                {/* 3 Card Pricing */}
                <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 mb-16 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            className={`shrink-0 w-[85vw] md:w-auto snap-center flex flex-col p-6 md:p-8 rounded-3xl transition-all duration-300 ${
                                plan.highlighted
                                    ? "bg-[#1c2a51] text-white shadow-xl scale-100 md:scale-[1.02]"
                                    : "bg-white border border-gray-100 md:border-transparent md:shadow-none shadow-sm hover:bg-gray-50"
                            }`}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.6,
                                delay: 0.2 + index * 0.1,
                            }}
                            whileHover={{ y: -5 }}
                        >
                            {/* 1. Bagian Judul & Subtitle */}
                            <div className="mb-4">
                                <h3
                                    className={`text-lg font-medium mb-1 ${plan.highlighted ? "text-white" : "text-[#1c2a51]"}`}
                                >
                                    {plan.name}
                                </h3>
                                <p
                                    className={`text-xs uppercase tracking-widest ${plan.highlighted ? "text-gray-300" : "text-[#9ba4b4]"}`}
                                >
                                    {plan.subtitle}
                                </p>
                            </div>

                            {/* 2. Foto Canva Pengganti Harga & Deskripsi */}
                            <div className="relative group rounded-2xl overflow-hidden aspect-[3/5] w-full bg-black/5 mb-6">
                                {/* Gambar */}
                                <img
                                    src={plan.img}
                                    alt={plan.name}
                                    className="w-full h-full object-cover transition-all duration-300 group-hover:blur-[2px] group-hover:scale-105"
                                />

                                {/* Overlay dan Tombol */}
                                <div
                                    className="absolute inset-0 bg-[#1c2a51]/40 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                    onClick={() => openModal(plan.img)}
                                >
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // Mencegah trigger ganda
                                            openModal(plan.img);
                                        }}
                                        className="px-6 py-3 rounded-full bg-white text-[#1c2a51] text-sm font-semibold hover:bg-[#e8eaef] transition-colors shadow-lg"
                                    >
                                        Lihat Detail
                                    </button>
                                </div>
                            </div>

                            {/* Tombol Pilih Paket Bawah */}
                            <motion.button
                                className={`w-full py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                                    plan.highlighted
                                        ? "bg-white text-[#1c2a51] hover:bg-gray-100 border-2 border-white"
                                        : "border-2 border-[#1c2a51] text-[#1c2a51] hover:bg-[#1c2a51] hover:text-white bg-transparent"
                                }`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Pilih Paket
                            </motion.button>
                        </motion.div>
                    ))}
                </div>

                {/* Policy & Info Cards */}
                <motion.div
                    className="grid md:grid-cols-3 gap-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    {policies.map((policy, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-2xl bg-white border border-[#f0f2f5] hover:border-[#d1d5db] transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.4,
                                delay: 0.7 + index * 0.1,
                            }}
                            whileHover={{ y: -2 }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[#1c2a51]" />
                                <h4 className="text-sm font-medium text-[#1c2a51]">
                                    {policy.title}
                                </h4>
                            </div>
                            <p className="text-sm text-[#9ba4b4] font-light leading-relaxed">
                                {policy.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* POPUP MODAL GAMBAR FULL */}
                <AnimatePresence>
                    {isModalOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex justify-center items-center p-4 md:p-8 pt-20 md:pt-8 bg-[#1c2a51]/80 backdrop-blur-sm"
                            onClick={closeModal}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                className="relative max-w-full max-h-[90vh] rounded-3xl overflow-hidden bg-white shadow-2xl p-2 md:p-4 flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Tombol Tutup (X) */}
                                <button
                                    onClick={closeModal}
                                    className="absolute top-4 right-4 z-10 p-2 md:p-3 rounded-full bg-[#1c2a51]/70 text-white hover:bg-[#1c2a51] transition-colors shadow-lg"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={3}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>

                                {/* Gambar Full Size */}
                                <img
                                    src={selectedImageSrc}
                                    alt="Detail Harga Canva"
                                    className="w-full max-h-[80vh] md:max-h-[85vh] object-contain rounded-2xl"
                                />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
