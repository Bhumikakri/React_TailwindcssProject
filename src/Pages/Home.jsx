import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Images
import earrings from "../assets/rings2.webp";
import ring from "../assets/rings.jpeg";
import pandent from "../assets/pandents.webp";
import mangalsutra from "../assets/nackles2.webp";
import logo from "../assets/logo.png";
import wedding1 from "../assets/weddingJewellery.webp";
import wedding2 from "../assets/weddingJewellery3.jpeg";
import wedding3 from "../assets/WeddingJewellery2.jpeg";
import wedding4 from "../assets/weddingJewellery4.jpeg";
import simple from "../assets/weddingJewellery5.jpeg";
import braclates from "../assets/diamond.webp";
import diamond1 from "../assets/DiamondNeckles1.webp";
import diamond2 from "../assets/DiamondNeckles2.webp";
import diamond3 from "../assets/DiamondNeckles3.jpeg";
import diamond4 from "../assets/DiamondNeckles4.webp";
import diamond5 from "../assets/DiamondNeckles5.jpeg";
import womenJ from "../assets/womenJewellery.jpeg";
import menJ from "../assets/MenJewellery.jpeg";
import kidsJ from "../assets/kidsJewellery.jpeg";
import ExchangeLogo from "../assets/ExchangeLogo.png";
import Puritylogo from "../assets/purity-logo.svg";
import trustlogo from "../assets/trust-logo.svg";
import jewelleryCare from "../assets/jewellery-care-guide.webp";
import bookappointment from "../assets/book-an-appointment.webp";
import blogs from "../assets/blogs.webp";

const Home = () => {
    const slides = [
        {
            image:
                "https://thvnext.bing.com/th/id/OIP.ENzXX8jd-HGfqO9AvW6FaQHaES?w=239&h=180&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3",
            title: "Timeless Elegance, Crafted with Perfection",
            description: "Discover luxury like never before.",
        },
        {
            image:
                "https://thvnext.bing.com/th/id/OIP.A8QKraJuhxJMdSvsXq5njQHaEK?w=291&h=181&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3",
            title: "Sparkle that Defines You",
            description: "Handcrafted beauty that shines forever.",
        },
        {
            image:
                "https://tse2.mm.bing.net/th/id/OIP.GnO8MLFN9LZv-FwQH9t2DAHaFi?cb=12&pid=ImgDet&w=474&h=354&rs=1&o=7&rm=3",
            title: "Where Art Meets Perfection",
            description: "Experience the brilliance of true craftsmanship.",
        },
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const collections = [
        { img: earrings, title: "EARRINGS" },
        { img: ring, title: "FINGER RINGS" },
        { img: pandent, title: "PENDANTS" },
        { img: mangalsutra, title: "MANGALSUTRA" },
        { img: braclates, title: "BRACELETS" },
    ];

    const diamondItems = [
        { img: diamond1, title: "Glamour Halo Diamond Bangle" },
        { img: diamond2, title: "Radiant Solitaire Ring" },
        { img: diamond3, title: "Dazzling Pendant Set" },
        { img: diamond4, title: "Elegant Diamond Earrings" },
        { img: diamond5, title: "Elegant Diamond Necklace" },
    ];

    return (
        <motion.div
            className="w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            {/* Hero Section */}
            <section className="relative w-full h-[90vh] overflow-hidden">
                {slides.map((slide, index) => (
                    <motion.div
                        key={index}
                        className={`absolute inset-0 flex flex-col items-center justify-center text-center text-white transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
                            }`}
                        style={{ backgroundImage: `url(${slide.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: index === currentSlide ? 1 : 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        {/* 🔸 Overlay tint */}
                        <div className="absolute inset-0 bg-[rgba(90,31,42,0.44)]" />

                        {/* 🔸 Content */}
                        <div className="relative z-10 flex flex-col items-center justify-center px-4">
                            <motion.img
                                src={logo}
                                alt="Soni Jewellers Logo"
                                className=" bg-[rgba(252,212,220,0.51)] rounded-full p-2 w-[160px] mb-6 drop-shadow-[0_0_10px_rgba(194,155,79,0.8)] hover:scale-105 transition-transform duration-300"
                                initial={{ opacity: 0, y: -40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 1 }}
                                
                            />

                            <motion.h1
                                className="text-4xl md:text-5xl font-serif font-bold mb-3"
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                            >
                                {slide.title}
                            </motion.h1>

                            <motion.p
                                className="text-base md:text-lg max-w-2xl mx-auto mb-6"
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                            >
                                {slide.description}
                            </motion.p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="mt-4 bg-[#c29b4f] text-black font-semibold py-3 px-8 rounded-md text-base shadow-md hover:bg-white hover:text-[#5a1f2a] transition-all duration-300"
                            >
                                <Link to="/products" className="no-underline text-inherit">
                                    Explore Collection
                                </Link>
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </section>

            {/* Collections Section */}
            <section className="py-24 px-6 md:px-16 lg:px-28 text-center bg-white">
                <h2 className="text-3xl md:text-4xl font-playfair text-[#5a1f2a] mb-6">
                    Find Your Perfect Match
                </h2>
                <p className="text-base md:text-lg text-gray-600 mb-12">Shop by Categories</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 md:gap-8">
                    {collections.map((item, index) => (
                        <motion.div
                            key={index}
                            className="px-6 py-10 bg-white border-2 border-[#c29b4f] font-semibold cursor-pointer transition-all duration-300 hover:bg-[#5a1f2a] hover:text-white rounded-xl shadow-sm"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-80 object-cover rounded-lg mb-4 transition-transform duration-300 hover:scale-105"
                            />
                            <h3 className="text-lg md:text-xl font-medium">{item.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* New Arrivals */}
            <motion.section
                className="py-20 bg-[#faf5f0] text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Content Top */}
                <motion.div
                    className="flex justify-between  items-center flex-wrap mb-16 px-6 md:px-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    {/* Left Text */}
                    <motion.div className="flex-1  font-serif text-left ">
                        <motion.h2
                            className="text-3xl font-bold md:text-4xl font-serif text-[#5a1f2a]"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            New Arrivals{" "}
                            <span className="bg-[#c29b4f] text-white text-sm px-3 py-1 rounded-full ml-2">
                                💎 500+ New Items
                            </span>
                        </motion.h2>
                        <motion.p
                            className="mt-4 font-semibold text-md text-[#444] leading-relaxed"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            New Arrivals Dropping Daily, Monday through Friday. <br />
                            Explore the Latest Launches Now!
                        </motion.p>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        className=" w-2/3 justify-end text-right mt-8 md:mt-0  flex items-center"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ duration: 0.4, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <motion.img
                            src={ring}
                            alt="New Arrival Rings"
                            className="max-w-[300px] w-full mx-auto md:mx-0 rounded-lg"
                            whileHover={{ scale: 1.1, rotate: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        />
                    </motion.div>
                </motion.div>

                {/* Category Cards */}
                <motion.div
                    className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[30px] justify-center"
                    initial="hidden"
                    whileInView="visible"
                    variants={{
                        visible: {
                            transition: { staggerChildren: 0.3 },
                        },
                    }}
                    viewport={{ once: true }}
                >
                    {[ // We map over the cards for cleaner code
                        { img: pandent, title: "Auspicious Pendants" },
                        { img: mangalsutra, title: "Mangalsutra" },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="bg-white p-5 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.08)] cursor-pointer transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-[240px] object-cover rounded-lg mb-4"
                            />
                            <h3 className="text-[#800000] text-[1.1rem] font-medium">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.section>


            {/* Tanishq World */}
            <motion.section
                className="bg-white py-24 px-6 md:px-20 text-center font-[Playfair_Display]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Title */}
                <motion.h2
                    className=" text-3xl font-bold md:text-4xl text-[#5a1f2a] mb-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Soni World
                </motion.h2>
                <motion.p
                    className="text-[#555] text-base md:text-lg mb-12 font-[Poppins]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    A companion for every occasion
                </motion.p>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
                    {[
                        { title: "Wedding", img: wedding1 },
                        { title: "Diamond", img: wedding2 },
                        { title: "Everyday Wear", img: wedding3 },
                        { title: "Festive", img: wedding4 },
                        { title: "Simple Wear", img: simple },]
                        .map((item, index) => (
                            <motion.div
                                key={index}
                                className="relative overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-lg transition-all duration-300"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.03 }}
                            >
                                {/* Image */}
                                <motion.img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-full h-80 object-cover rounded-xl"
                                    whileHover={{ scale: 1.1, filter: "brightness(0.85)" }}
                                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                                />

                                {/* Title Overlay */}
                                <motion.h3
                                    className="absolute bottom-5 left-5 bg-[rgba(90,31,42,0.7)] text-white text-lg md:text-xl px-4 py-2 rounded-md font-[Playfair_Display]"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.3 }}
                                    viewport={{ once: true }}
                                >
                                    {item.title}
                                </motion.h3>
                            </motion.div>
                        ))}
                </div>
            </motion.section>

            {/* Styling 101 With Diamonds */}
            <motion.section
                className="bg-[#faf8f5] py-24 px-6 md:px-20 text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Title */}
                <motion.h2
                    className="text-3xl md:text-5xl font-bold font-[Playfair_Display] text-[#5a1f2a] mb-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Styling 101 With Diamonds
                </motion.h2>
                <motion.p
                    className="text-[#555] text-base md:text-xl mb-12 font-[Poppins]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Trendsetting diamond jewellery suited for every occasion
                </motion.p>

                {/* Diamond Carousel / Cards */}
                <div className="flex justify-center gap-8 flex-wrap">
                    {diamondItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg w-[260px] cursor-pointer transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1,
                                boxShadow: "0 12px 25px rgba(0, 0, 0, 0.15)",

                            }}
                        >
                            <motion.img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-[320px] object-cover border-b-4 border-[#c29b4f]"
                                whileHover={{ scale: 1.08, filter: "brightness(0.9)" }}
                                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                            />
                            <h3 className="text-[#5a1f2a]  text-[1rem] font-semibold py-5 px-3 font-[Poppins]">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Assurance Section */}
            <motion.section
                className="flex flex-wrap items-center justify-between py-[100px] px-[80px] bg-white border-y border-[#eee]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Left Side */}
                <div className="flex-1 min-w-[280px]">
                    <motion.h2
                        className="font-['Playfair_Display'] text-[2.8rem] text-black mb-2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Soni <span className="text-[#5e1f1f]">Assurance</span>
                    </motion.h2>

                    <motion.p
                        className="text-[1.2rem] text-gray-600 mt-2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Crafted by experts, cherished by you
                    </motion.p>
                </div>

                {/* Right Side */}
                <div className="flex-1 flex justify-evenly flex-wrap gap-10 text-center min-w-[280px] mt-10 md:mt-0">
                    {[
                        { icon: "🔨", title: "Quality Craftsmanship" },
                        { icon: "💛", title: "Ethically Sourced" },
                        { icon: "💎", title: "100% Transparency" },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center justify-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="text-5xl text-[#b8860b] mb-3">{item.icon}</div>
                            <h3 className="text-[1.1rem] text-[#5e1f1f] font-semibold">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Soni Promise Section */}
            <section className="py-12 px-4 bg-white">
                <p className="text-center text-xl font-semibold italic text-[#5a3038] mb-8">
                    Trust us to be part of your precious moments and to deliver jewellery that you'll cherish forever.
                </p>
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { img: ExchangeLogo, title: "Soni Exchange" },
                        { img: Puritylogo, title: "The Purity Guarantee" },
                        { img: trustlogo, title: "Complete Transparency and Trust" },
                        { img: "/assets/soni-maintenance.png", title: "Lifetime Maintenance" },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center bg-white p-4 rounded-lg cursor-pointer hover:scale-105 transition-transform"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <img src={item.img} alt={item.title} className="w-16 h-16 mb-2" />
                            <h3 className="text-gray-800 font-medium text-center">{item.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Curated Section */}
            <motion.section
                className="text-center py-[100px] px-[80px] bg-white font-[Playfair_Display]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h2 className="text-[2.5rem] font-semibold text-[#111] mb-2">Curated For You</h2>
                <p className="text-[1.1rem] text-[#666] mb-[60px]">Shop By Gender</p>

                <div className="flex justify-center gap-[40px] flex-wrap">
                    {[
                        { img: womenJ, title: "Women Jewellery" },
                        { img: menJ, title: "Men Jewellery" },
                        { img: kidsJ, title: "Kids Jewellery" },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="w-[320px] bg-white rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.1)]"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="overflow-hidden rounded-2xl">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-500 ease-in-out hover:scale-105"
                                />
                            </div>
                            <h3 className="text-[1.2rem] text-[#5e1f1f] mt-4 font-medium">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Soni Experience Section */}
            <motion.section
                className="text-center py-[100px] px-[80px] bg-white border-y border-[#eee] font-[Playfair_Display]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                {/* Title */}
                <h2 className="text-[2.6rem] text-[#111] font-semibold mb-2">Soni Experience</h2>
                <p className="text-[1.1rem] text-[#6d4b4b] mb-[60px]">
                    Find a Boutique or Book a Consultation
                </p>

                {/* Cards Grid */}
                <div className="flex justify-center gap-[40px] flex-wrap">
                    {[
                        {
                            img: bookappointment,
                            title: "Book a Virtual Consultation",
                        },
                        {
                            img: jewelleryCare,
                            title: "Take a Guide",
                        },
                        {
                            img: blogs,
                            title: "blogs",
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="w-[330px] bg-white rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.1)]"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-full h-[230px] object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                                />
                            </div>
                            <h3 className="text-[1.1rem] text-[#5e1f1f] font-medium p-4">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* About Section */}
            <motion.section
                className="py-[60px] px-[60px] bg-[#fff5e1] text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h3 className="text-[#5e1f1f] mb-[15px] text-2xl font-bold">
                    Why Choose Soni Jewellers?
                </h3>
                <p className="text-[#333] max-w-6xl mx-auto leading-relaxed text-[1rem]">
                    With over 25 years of craftsmanship, each design at Soni Jewellers is a
                    masterpiece of purity and elegance. Certified gold, trusted service,
                    unmatched beauty.
                </p>
            </motion.section>
        </motion.div>
    );
};

export default Home;
