import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Aboutus from "./components/Aboutus";
import Layanan from "./components/Layanan";
import Harga from "./components/Harga";
import Testimonial from "./components/Testimonial";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Projectly() {
    const [activeSection, setActiveSection] = useState("Home");
    const [isIsolated, setIsIsolated] = useState(false);

    const handleNavClick = (id) => {
        setActiveSection(id);

        if (id === "Home") {
            setIsIsolated(false);
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 50);
        } else {
            setIsIsolated(true);
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    };

    useEffect(() => {
        if (isIsolated) return;

        const handleScroll = () => {
            const sections = [
                "Home",
                "Aboutus",
                "Layanan",
                "Harga",
                "Testimonial",
                "FAQ",
            ];
            const scrollPosition = window.scrollY;

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const offsetTop = element.offsetTop - 120;
                    const offsetBottom = offsetTop + element.offsetHeight;

                    if (
                        scrollPosition >= offsetTop &&
                        scrollPosition < offsetBottom
                    ) {
                        setActiveSection(sectionId);
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [isIsolated]);

    return (
        <div className="bg-white text-[#1c2a51] min-h-screen font-sans antialiased flex flex-col justify-between">
            <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

            {/* pt-16 pada mobile dan pt-20 pada desktop memberi jarak pas di bawah Navbar */}
            <main className="pt-24 md:pt-20 flex-1">
                {!isIsolated ? (
                    /* MODE LANDING PAGE */
                    <div className="flex flex-col">
                        <section id="Home">
                            <Home />
                        </section>
                        <section id="Aboutus">
                            <Aboutus />
                        </section>
                        <section id="Layanan">
                            <Layanan />
                        </section>
                        <section id="Harga">
                            <Harga />
                        </section>
                        <section id="Testimonial">
                            <Testimonial />
                        </section>
                        <section id="FAQ">
                            <FAQ />
                        </section>
                    </div>
                ) : (
                    /* MODE TERISOLASI: Render langsung tanpa wrapper tambahan agar struktur tidak acak-acakan */
                    <div className="w-full min-h-[calc(100vh-160px)]">
                        {activeSection === "Aboutus" && <Aboutus />}
                        {activeSection === "Layanan" && <Layanan />}
                        {activeSection === "Harga" && <Harga />}
                        {activeSection === "Testimonial" && <Testimonial />}
                        {activeSection === "FAQ" && <FAQ />}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
