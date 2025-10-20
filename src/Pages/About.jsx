import React from "react";
import { motion } from "framer-motion";
import aboutImage from "../assets/weddingJewellery.webp"; // Replace with your actual image
import { Link } from "react-router-dom";

const About = () => {
    return (
        <section
            id="about"
            className="w-full py-24 px-8 md:px-16 bg-gradient-to-b from-[#fffaf5] to-[#fdf6ec] overflow-hidden"
        >
            {/* Container */}
            <motion.div
                className="flex flex-wrap items-center justify-between gap-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                {/* Left Side Image */}
                <div className="flex-1 basis-[45%] relative">
                    <motion.img
                        src={aboutImage}
                        alt="Soni Jewellery"
                        className="w-full rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition-transform duration-500 hover:scale-[1.03] hover:shadow-[0_15px_40px_rgba(184,134,11,0.3)]"
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.3),transparent)]"></div>
                </div>

                {/* Right Side Content */}
                <div className="flex-1 basis-[50%] flex flex-col justify-center text-gray-800">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-5 text-[#2e2e2e] capitalize"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        About <span className="text-[#b8860b]">Soni Jewellery</span>
                    </motion.h2>

                    <motion.p
                        className="text-base md:text-lg leading-relaxed text-justify text-gray-600 mb-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        Welcome to <strong>Soni Jewellery</strong>, where elegance meets legacy.
                        Established with a passion for perfection, we craft timeless jewellery
                        that mirrors your individuality and emotions. Every piece in our
                        collection is a masterpiece — born from the union of traditional artistry
                        and modern innovation.
                    </motion.p>

                    <motion.p
                        className="text-base md:text-lg leading-relaxed text-justify text-gray-600 mb-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        Our artisans carefully handcraft each design using ethically sourced
                        materials — from glittering diamonds to radiant gold and dazzling silver.
                        At Soni Jewellery, every sparkle reflects a story of love, trust, and
                        timeless beauty.
                    </motion.p>

                    <motion.p
                        className="text-base md:text-lg leading-relaxed text-justify text-gray-600"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        Whether you're celebrating a milestone or seeking everyday elegance, our
                        jewellery ensures that every moment becomes extraordinary.
                    </motion.p>

                    <Link to="/products" className=" text-blue-50 no-underline">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-6 bg-gradient-to-r from-[#b8860b] to-[#e0b94d] text-white font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300 hover:from-[#a67c00] hover:to-[#d4aa2c] hover:shadow-[0_4px_15px_rgba(184,134,11,0.4)]"
                        >
                            Explore Our Collection

                        </motion.button>
                    </Link>
                </div>
            </motion.div>

            {/* Why Choose Us Section */}
            <motion.div
                className="mt-24 text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h3 className="text-3xl md:text-4xl font-semibold text-[#2e2e2e] mb-10">
                    Why Choose <span className="text-[#b8860b]">Soni Jewellery?</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Crafted with Care",
                            desc: "Each piece is handcrafted by skilled artisans, ensuring quality and uniqueness in every detail.",
                        },
                        {
                            title: "Certified Authenticity",
                            desc: "We provide hallmark certification for gold, and all diamonds are conflict-free and certified.",
                        },
                        {
                            title: "Timeless Designs",
                            desc: "Our collections blend heritage designs with contemporary styles for every generation.",
                        },
                        {
                            title: "Trusted Legacy",
                            desc: "With years of craftsmanship and customer trust, Soni Jewellery stands for purity and excellence.",
                        },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            className="bg-white rounded-xl p-6 shadow-md hover:shadow-[0_10px_25px_rgba(184,134,11,0.2)] transition-transform duration-300 hover:-translate-y-1"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: i * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="text-[#b8860b] text-lg font-semibold mb-2">
                                {item.title}
                            </h4>
                            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default About;