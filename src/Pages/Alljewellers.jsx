import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import image from "../assets/imag2.webp";
import imag2 from "../assets/imagee.webp";


const sampleProducts = [
    {
        id: 1,
        name: "Gold Necklace",
        images: [imag2, imag2],
        price: "₹35,000",
    },
    {
        id: 2,
        name: "Diamond Ring",
        images: [image, image],
        price: "₹20,000",
    },
];

const Alljewellers = () => {

    const [products, setProducts] = useState([]);
    // you can fetch from API instead of sample data
    useEffect(() => {
        // fetch your products from backend
        // fetch("/api/products").then(res => res.json()).then(setProducts);
        setProducts(sampleProducts);
    }, []);


    return (
        <section
            id="all-jewellery"
            className="py-20 px-6 sm:px-10 md:px-16 lg:px-24 bg-[#faf7f2]"
        >
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-[#2e2e2e]">
                All Jewellery
            </h2>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                {["Necklaces", "Rings", "Earrings", "Bridal Sets"].map((category) => (
                    <div
                        key={category}
                        className="border-1 border-[#523d07] text-[#b8860b] px-5 py-2 rounded-full font-medium hover:bg-[#b8860b] hover:text-white cursor-pointer hover:border-0"
                    >
                        {category}
                    </div>
                ))}
            </div>

            {/* Product Grid */}
            <div className="grid gap-6 sm:gap-8 grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
                {products.map((product) => (
                    <motion.div
                        key={product.id}
                        className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:-translate-y-1 transition-transform duration-300"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        {/* Image container */}
                        <div className="relative w-full pt-[100%] overflow-hidden">
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                            />
                            {product.images[1] && (
                                <img
                                    src={product.images[1]}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                />
                            )}

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/25 opacity-0 flex items-center justify-center transition-opacity duration-300 hover:opacity-100">
                                <button className="bg-white text-[#b8860b] px-5 py-2 rounded-full font-semibold hover:bg-[#b8860b] hover:text-white transition-colors duration-300">
                                    View
                                </button>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-[#333] mb-1">
                                {product.name}
                            </h3>
                            <p className="text-gray-500">{product.price}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-10">
                <button className="bg-[#b8860b] text-white px-8 py-3 rounded-full font-medium hover:bg-[#a67c00] transition-all duration-300">
                    Load More
                </button>
            </div>
        </section>
    )
}

export default Alljewellers