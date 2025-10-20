import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "../Pages/Home";
import About from "../Pages/About";
import AllJweelers from "../Pages/Alljewellers";
// import Collections from "";
import TermConditions from "../Pages/Privacy";
import Lowernavbar from "./Lowernavbar";


const MainPage = () => {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Navbar */}
      <Navbar />
      <Lowernavbar />

      {/* Main Position */}

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<AllJweelers />} />
          {/* <Route path="/collection" element={<Collections />} /> */}
          <Route path="/privacypolicy" element={<TermConditions />} />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default MainPage;
