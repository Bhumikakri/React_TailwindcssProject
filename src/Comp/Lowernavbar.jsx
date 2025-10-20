import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import allJewellery from "../assets/all-jewellery-l1.svg";
import diamondl1 from "../assets/diamond-l1.svg";
import earringsl1 from "../assets/earrings-l1.svg";

const Lowernavbar = () => {

    const [isScrolled, setIsScrolled] = useState(false);

    // Detect scroll
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 100);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return (

        <motion.div
            className={`  w-full  ${isScrolled
                ? "sticky top-0 left-0 z-50"
                : "bg-white"
                }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            <motion.section
                className="bg-white border-b border-gray-200 sticky top-0 left-0 z-50 shadow-sm py-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
            >
                <motion.div
                    className="flex justify-center items-center gap-8 flex-wrap max-w-[1200px] mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.1 },
                        },
                    }}
                >
                    {[
                        { src: diamondl1, label: "About us", link: "/about" },
                        { src: earringsl1, label: "Privacy Policy", link: "/privacypolicy" },
                        { src: allJewellery, label: "All Jewellery", link: "/products" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            className="flex flex-col items-center justify-center cursor-pointer text-center gap-1.5 transition-transform duration-300 hover:scale-110"
                            variants={{
                                hidden: { opacity: 0, y: 5 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.4 }}
                        >
                            <Link to={item.link} className="flex flex-row items-center">
                                <img src={item.src} alt={item.label} className="w-4 h-4 md:w-6 md:h-6 object-contain mb-1.5 transition-transform duration-300 hover:scale-110" />
                                <span className="text-[14px] md:text-sm text-[#5a2a2a] font-medium font-poppins hover:text-[#c29b4f]">{item.label}</span>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.section>
        </motion.div>
    )
}

export default Lowernavbar