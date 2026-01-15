import React from "react";
import Navbar from "../components/common/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/common/Footer";
import IMAGES from "../assets/images/image";

const PublicLayout = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${IMAGES.HOME_BACKGROUND})`,
      }}
      className="bg-cover text-[#D4D6EB] p-5 flex flex-col min-h-screen"
    >
      <div className="sticky top-5 max-w-400.25 mx-auto z-30 w-full ">
        <Navbar />
      </div>
      <main className="max-w-400.25 mx-auto mb-10 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
