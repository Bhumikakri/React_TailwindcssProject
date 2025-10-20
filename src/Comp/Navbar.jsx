import React, { useEffect, useState } from "react";
import logo from "../assets/logo3.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaSearch, FaMicrophone, FaStore, FaHeart, FaUser } from "react-icons/fa";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    // Detect scroll
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 100);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            className={`sticky top-0 z-[1000] w-full backdrop-blur-sm transition-all duration-400 ease-out shadow-sm ${isScrolled
                ? "stick top-11/12 left-2 w-full rounded-full bg-white/95 border border-yellow-300/30 shadow-lg px-10 py-3"
                : "bg-white"
                }`}
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
        >
            <div className="flex items-center justify-center max-w-[1200px] mx-auto w-full transition-all duration-300 ease-in-out flex-wrap gap-2 md:gap-4">
                {/* Logo */}
                <motion.div
                    className="cursor-pointer"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Link to="/">
                        <img
                            src={logo}
                            alt="Soni Jeweller"
                            className={`transition-all duration-300 ${isScrolled ? "h-12" : "h-16"
                                }`}
                        />
                    </Link>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    className={`flex items-center bg-white border border-gray-200 rounded-full px-4 py-2 flex-1 min-w-[260px] md:mx-5 transition-all duration-300 ${isScrolled ? "w-1/4 min-w-[200px]" : "w-full"
                        }`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <FaSearch className="text-[#7a3d3d] text-lg mr-2 cursor-pointer hover:text-[#5e2929]" />
                    <input
                        type="text"
                        placeholder="Search for Gold Jewellery, Diamond Jewellery and more..."
                        className="flex-1 outline-none border-none text-sm text-[#7a3d3d] placeholder:text-gray-400"
                    />
                    <FaMicrophone className="text-[#7a3d3d] text-lg ml-2 cursor-pointer hover:text-[#5e2929]" />
                </motion.div>

                {/* Right Side Icons */}
                <motion.div
                    className="flex items-center gap-5 md:gap-6"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}

                >
                    {[FaStore, FaHeart, FaUser].map((Icon, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.8 }}
                            className="cursor-pointer"
                        >
                            <Icon className="text-[#7a3d3d] text-lg hover:text-[#5e2929]" />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
