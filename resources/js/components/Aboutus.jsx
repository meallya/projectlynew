import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Aboutus() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="Aboutus"
            className="px-6 lg:px-8 pt-4 md:pt-8 pb-16 md:pb-20 bg-white relative overflow-hidden"
            ref={ref}
        >
            <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-[#e8eaef] opacity-30"
                initial={{ scale: 0, x: 100 }}
                animate={isInView ? { scale: 1, x: 0 } : {}}
                transition={{ duration: 1.2, ease: "easeOut" }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <p className="text-sm text-[#9ba4b4] mb-6 uppercase tracking-[0.2em] font-medium">
                            About Us
                        </p>
                        <h2 className="text-3xl md:text-4xl font-light leading-tight mb-6 tracking-tight">
                            Sederhana,
                            <br />
                            penuh makna.
                        </h2>
                    </motion.div>

                    <motion.div
                        className="space-y-6 text-lg text-[#394867] font-light leading-relaxed"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut",
                        }}
                    >
                        <p>
                            Kami percaya bahwa karya digital terbaik lahir dari
                            kejelasan, bukan kerumitan. Setiap desain, setiap
                            baris kode, dan setiap interaksi dibuat dengan
                            tujuan yang jelas.
                        </p>
                        <p>
                            Sebagai studio kecil beranggotakan tiga orang, kami
                            memang sengaja tetap kecil. Artinya kami lebih
                            banyak mendengarkan, memahami lebih dalam, dan
                            membangun hal-hal yang benar-benar berarti.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
