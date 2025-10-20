import React from "react";
import { FaWhatsapp, FaEnvelope, FaRegCommentDots } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#5a1f2a] text-white py-10 px-10 font-serif">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20">

        {/* 🟡 Logo + QR Section */}
        <div className="text-center">
          <h2 className=" text-3xl font-semibold mb-2">SONI JEWELLERS</h2>
          <p className="text-lg mb-4">Download the Soni Jewellers App Now</p>
          <img
            src="https://thvnext.bing.com/th/id/OIP.6t1ftMXoZoGi4JliXQrUJQHaHa?w=187&h=187&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3"
            alt="QR Code"
            className="w-20 h-20 mx-auto"
          />
        </div>

        {/* 🔗 Useful Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Useful Links</h2>
          <ul className="space-y-2">
            {[
              "Delivery Information",
              "International Shipping",
              "Payment Options",
              "Track your Order",
              "Returns",
              "Find a Store",
            ].map((item, index) => (
              <li
                key={index}
                className="text-[#bbbbbb] text-sm hover:text-white cursor-pointer transition-colors"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ℹ️ Information */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Information</h2>
          <ul className="space-y-2">
            <li className="text-[#bbbbbb] text-sm hover:text-white cursor-pointer">
              Blog
            </li>
            <li className="text-[#bbbbbb] text-sm hover:text-white cursor-pointer">
              Offers & Contest Details
            </li>
            <li className="text-[#bbbbbb] text-sm hover:text-white cursor-pointer">
              Help & FAQs
            </li>
            <Link to="/about" className="no-underline">
              <li className="text-[#bbbbbb] text-sm hover:text-white cursor-pointer">
                About Us
              </li>
            </Link>
          </ul>
        </div>

        {/* 📞 Contact Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <p className="text-lg">1800-266-0123</p>

          <div className="mt-5">
            <h2 className="text-xl font-semibold mb-2">Chat With Us</h2>
            <p className="text-lg">+91 8147349242</p>
            <div className="flex gap-4 text-2xl mt-3">
              <FaWhatsapp className="hover:text-green-400 transition-colors cursor-pointer" />
              <FaEnvelope className="hover:text-yellow-400 transition-colors cursor-pointer" />
              <FaRegCommentDots className="hover:text-blue-400 transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
