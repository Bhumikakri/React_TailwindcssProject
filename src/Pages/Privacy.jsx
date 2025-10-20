import React from 'react'
import { motion } from "framer-motion";

const Privacy = () => {
    return (
        <motion.section
            id="privacy-security"
            className="px-6 sm:px-10 md:px-20 lg:px-32 py-16 bg-gradient-to-br from-[#fff8f2] to-[#ffe7d2] text-gray-800 font-poppins rounded-2xl shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}

        >
            {/* Title */}
            <motion.h2
                className="text-center text-3xl sm:text-4xl font-bold text-[#c69749] mb-3 tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
            >
                Privacy & Security
            </motion.h2>

            {/* Subtitle */}
            <motion.p
                className="text-center text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
            >
                At <strong>Soni Jewellery</strong>, your trust is our most valuable gem.
                We are dedicated to keeping your personal information safe and ensuring
                a secure shopping experience.
            </motion.p>

            {/* Cards */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                {[
                    {
                        title: "🔒 Data Protection",
                        text: "We use advanced encryption (SSL) to protect your personal and payment details. Your data is never shared or sold to any third party.",
                    },
                    {
                        title: "🛍️ Secure Transactions",
                        text: "All payments are processed through trusted gateways with multi-layer authentication, ensuring 100% safe and reliable transactions.",
                    },
                    {
                        title: "💬 Confidentiality Promise",
                        text: "Your preferences, browsing history, and communication with us remain strictly confidential — just between you and Soni Jewellery.",
                    },
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className="bg-white rounded-xl p-6 sm:p-8 w-full sm:w-[320px] text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-[#b8860b] font-semibold text-lg mb-3">
                            {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                    </motion.div>
                ))}
            </div>

            {/* Footer */}
            <motion.div
                className="mt-12 text-center italic text-gray-700 text-sm sm:text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
            >
                💖 Your privacy matters to us. Feel secure while exploring the beauty of
                our timeless jewellery collections.
            </motion.div>
        </motion.section>
    )
}

export default Privacy