import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Kontak({ isOpen, onClose }) {
    const [contactMethod, setContactMethod] = useState("email");

    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        message: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [notification, setNotification] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const showNotification = (type, message) => {
        setNotification({
            type,
            message,
        });

        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    // =========================================================
    // KIRIM PESAN VIA EMAIL / RESEND
    // =========================================================
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.contact.trim() ||
            !formData.message.trim()
        ) {
            showNotification(
                "error",
                "Mohon lengkapi semua data terlebih dahulu.",
            );
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/send-contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    contact: formData.contact,
                    message: formData.message,
                }),
            });

            const result = await response.json();

            if (response.ok) {
                showNotification(
                    "success",
                    "Pesan terkirim! Kami akan segera menghubungi Anda.",
                );

                setFormData({
                    name: "",
                    contact: "",
                    message: "",
                });

                setTimeout(() => {
                    onClose();
                }, 1500);
            } else {
                showNotification(
                    "error",
                    result.message || result.error || "Gagal mengirim pesan.",
                );
            }
        } catch (error) {
            console.error("Error:", error);

            showNotification(
                "error",
                "Terjadi kesalahan koneksi. Silakan coba lagi.",
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleWhatsApp = (e) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.message.trim()) {
            showNotification(
                "error",
                "Mohon isi nama dan kebutuhan proyek terlebih dahulu.",
            );
            return;
        }

        // Nomor WhatsApp Admin Projectly
        const adminNumber = "6281927134721";

        const message = `Halo Projectly 👋

Saya ingin berkonsultasi mengenai proyek.

Nama: ${formData.name}

Kebutuhan Proyek:
${formData.message}`;

        const whatsappUrl = `https://wa.me/${adminNumber}?text=${encodeURIComponent(
            message,
        )}`;

        window.open(whatsappUrl, "_blank");
    };

    // =========================================================
    // PINDAH TAB
    // =========================================================
    const changeMethod = (method) => {
        setContactMethod(method);
        setNotification(null);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 py-8 sm:items-center sm:py-4">
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        className="relative w-full max-w-lg bg-white rounded-3xl p-5 sm:p-6 md:p-8 shadow-2xl z-10 border border-[#e5e8ec] my-auto"
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            duration: 0.25,
                            ease: "easeOut",
                        }}
                    >
                        {/* Close */}
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full text-[#9ba4b4] hover:text-[#1c2a51] hover:bg-[#fafbfc] transition-colors disabled:opacity-50"
                            aria-label="Tutup modal"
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
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>

                        {/* Header */}
                        <div className="mb-5 sm:mb-6 pr-10">
                            <p className="text-xs text-[#9ba4b4] uppercase tracking-widest font-medium mb-1">
                                Hubungi Kami
                            </p>

                            <h3 className="text-xl sm:text-2xl font-light text-[#1c2a51] tracking-tight">
                                Mulai diskusi proyek.
                            </h3>

                            <p className="mt-2 text-sm leading-relaxed text-[#7c8798]">
                                Pilih cara yang paling nyaman untuk menghubungi
                                tim Projectly.
                            </p>
                        </div>

                        {/* Contact Method */}
                        <div className="grid grid-cols-2 gap-2 p-1.5 mb-5 sm:mb-6 bg-[#f5f6f8] rounded-2xl">
                            {/* Email */}
                            <button
                                type="button"
                                onClick={() => changeMethod("email")}
                                className={`py-2.5 sm:py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                                    contactMethod === "email"
                                        ? "bg-white text-[#1c2a51] shadow-sm"
                                        : "text-[#8a95a5] hover:text-[#1c2a51]"
                                }`}
                            >
                                Kirim Pesan
                            </button>

                            {/* WhatsApp */}
                            <button
                                type="button"
                                onClick={() => changeMethod("whatsapp")}
                                className={`py-2.5 sm:py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                                    contactMethod === "whatsapp"
                                        ? "bg-white text-[#1c2a51] shadow-sm"
                                        : "text-[#8a95a5] hover:text-[#1c2a51]"
                                }`}
                            >
                                WhatsApp
                            </button>
                        </div>

                        {/* Notification */}
                        <AnimatePresence mode="wait">
                            {notification && (
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: -8,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -8,
                                    }}
                                    className={`mb-5 p-3 rounded-xl text-sm ${
                                        notification.type === "success"
                                            ? "bg-green-50 text-green-700 border border-green-200"
                                            : "bg-red-50 text-red-700 border border-red-200"
                                    }`}
                                >
                                    {notification.message}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ================================================= */}
                        {/* EMAIL FORM */}
                        {/* ================================================= */}

                        <AnimatePresence mode="wait">
                            {contactMethod === "email" && (
                                <motion.div
                                    key="email"
                                    initial={{
                                        opacity: 0,
                                        x: -10,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        x: 10,
                                    }}
                                    transition={{
                                        duration: 0.2,
                                    }}
                                >
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-3.5 sm:space-y-4"
                                    >
                                        {/* Nama */}
                                        <div>
                                            <label className="block text-xs font-medium text-[#394867] mb-1.5">
                                                Nama Lengkap
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Masukkan nama Anda"
                                                disabled={isLoading}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-[#e8eaef] bg-[#fafbfc] text-sm text-[#1c2a51] placeholder-[#9ba4b4] focus:outline-none focus:border-[#1c2a51] focus:bg-white transition-all disabled:opacity-50"
                                            />
                                        </div>

                                        {/* Contact */}
                                        <div>
                                            <label className="block text-xs font-medium text-[#394867] mb-1.5">
                                                Email
                                            </label>

                                            <input
                                                type="text"
                                                name="contact"
                                                value={formData.contact}
                                                onChange={handleChange}
                                                placeholder="contoh: email@domain.com"
                                                disabled={isLoading}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-[#e8eaef] bg-[#fafbfc] text-sm text-[#1c2a51] placeholder-[#9ba4b4] focus:outline-none focus:border-[#1c2a51] focus:bg-white transition-all disabled:opacity-50"
                                            />
                                        </div>

                                        {/* Pesan */}
                                        <div>
                                            <label className="block text-xs font-medium text-[#394867] mb-1.5">
                                                Kebutuhan Proyek
                                            </label>

                                            <textarea
                                                name="message"
                                                rows={3}
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Ceritakan sedikit mengenai proyek yang ingin Anda buat..."
                                                disabled={isLoading}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-[#e8eaef] bg-[#fafbfc] text-sm text-[#1c2a51] placeholder-[#9ba4b4] focus:outline-none focus:border-[#1c2a51] focus:bg-white transition-all resize-none disabled:opacity-50"
                                            />
                                        </div>

                                        {/* Submit */}
                                        <motion.button
                                            type="submit"
                                            whileHover={{
                                                scale: isLoading ? 1 : 1.01,
                                            }}
                                            whileTap={{
                                                scale: isLoading ? 1 : 0.98,
                                            }}
                                            disabled={isLoading}
                                            className="w-full py-3.5 rounded-xl bg-[#1c2a51] text-white text-sm font-medium hover:bg-[#394867] transition-colors shadow-sm disabled:opacity-70 flex items-center justify-center gap-2"
                                        >
                                            {isLoading ? (
                                                <>
                                                    <motion.div
                                                        animate={{
                                                            rotate: 360,
                                                        }}
                                                        transition={{
                                                            duration: 1,
                                                            repeat: Infinity,
                                                            ease: "linear",
                                                        }}
                                                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                                                    />
                                                    Mengirim...
                                                </>
                                            ) : (
                                                "Kirim Pesan"
                                            )}
                                        </motion.button>

                                        <p className="text-[11px] leading-relaxed text-center text-[#9ba4b4]">
                                            Pesan akan diteruskan ke tim
                                            Projectly. Kami akan menghubungi
                                            Anda melalui kontak yang diberikan.
                                        </p>
                                    </form>
                                </motion.div>
                            )}

                            {/* ================================================= */}
                            {/* WHATSAPP FORM */}
                            {/* ================================================= */}

                            {contactMethod === "whatsapp" && (
                                <motion.div
                                    key="whatsapp"
                                    initial={{
                                        opacity: 0,
                                        x: 10,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        x: -10,
                                    }}
                                    transition={{
                                        duration: 0.2,
                                    }}
                                >
                                    <form
                                        onSubmit={handleWhatsApp}
                                        className="space-y-3.5 sm:space-y-4"
                                    >
                                        {/* Nama */}
                                        <div>
                                            <label className="block text-xs font-medium text-[#394867] mb-1.5">
                                                Nama
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Masukkan nama Anda"
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-[#e8eaef] bg-[#fafbfc] text-sm text-[#1c2a51] placeholder-[#9ba4b4] focus:outline-none focus:border-[#1c2a51] focus:bg-white transition-all"
                                            />
                                        </div>

                                        {/* Kebutuhan */}
                                        <div>
                                            <label className="block text-xs font-medium text-[#394867] mb-1.5">
                                                Kebutuhan Proyek
                                            </label>

                                            <textarea
                                                name="message"
                                                rows={3}
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Ceritakan sedikit mengenai proyek yang ingin Anda buat..."
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-[#e8eaef] bg-[#fafbfc] text-sm text-[#1c2a51] placeholder-[#9ba4b4] focus:outline-none focus:border-[#1c2a51] focus:bg-white transition-all resize-none"
                                            />
                                        </div>

                                        {/* WA Button */}
                                        <motion.button
                                            type="submit"
                                            whileHover={{
                                                scale: 1.01,
                                            }}
                                            whileTap={{
                                                scale: 0.98,
                                            }}
                                            className="w-full py-3.5 rounded-xl bg-[#1c2a51] text-white text-sm font-medium hover:bg-[#394867] transition-colors shadow-sm"
                                        >
                                            Lanjut ke WhatsApp
                                        </motion.button>

                                        <p className="text-[11px] leading-relaxed text-center text-[#9ba4b4]">
                                            Anda akan diarahkan ke WhatsApp
                                            dengan pesan yang sudah disiapkan.
                                        </p>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Footer */}
                        <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#e5e8ec]">
                            <p className="text-[11px] text-center text-[#a1a9b6]">
                                Projectly · Design, Development & Digital
                                Solutions
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
