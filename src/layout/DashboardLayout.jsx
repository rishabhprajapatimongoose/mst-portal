import React from "react";
import Navbar from "../components/common/Navbar";
import IMAGES from "../assets/images/image";
import { Outlet } from "react-router-dom";
import Footer from "../components/common/Footer";

const DashboardLayout = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${IMAGES.HOME_BACKGROUND})`,
      }}
      className="bg-cover text-[#D4D6EB] p-5 min-h-screen flex flex-col"
    >
      <div className="sticky w-full top-5 max-w-400.25 mx-auto z-30">
        <Navbar />
      </div>
      <main className="max-w-400.25 w-full mx-auto mb-10 flex-1 flex ">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
