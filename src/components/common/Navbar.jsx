import React from "react";
import IMAGES from "../../assets/images/image";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { BiChevronRightCircle } from "react-icons/bi";

const LinkHoverEffect = () => {
  return (
    <span className="opacity-0 group-hover:opacity-100 absolute bottom-0 right-0 left-0  h-[1.5px] w-full bg-linear-to-r from-[#010211] via-[#C2C4E4] to-[#010211]"></span>
  );
};

const Navbar = () => {
  return (
    <nav className="h-19.25 z-40 px-4 rounded-xl mb-2.5 backdrop-blur-xs border border-[#433F3F] flex gap-2.5 items-center justify-between">
      <div>
        <img src={IMAGES.LOGO} alt="Logo" />
      </div>
      <div className="hidden md:flex   gap-20 items-center">
        <div className="flex gap-20 items-center">
          <Link to={"/"} className="py-2 relative group">
            Growth Calculator
            <LinkHoverEffect />
          </Link>
          <div className="flex gap-10 items-center">
            <Link to={"/login"} className="relative py-2 group">
              Login
              <LinkHoverEffect />
            </Link>
            <Link to={"/register"} className="items-center flex">
              <Button children={"Register For Validator"} variant="secondary" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
