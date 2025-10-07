import React, { useState } from "react";
import { NavLink } from "react-router-dom";

// ------------------------------React images------------------
import logo from "./Images/logo.png";

// --------------------------React Icons-----------------------
import { IoLogoTwitter } from "react-icons/io";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaGooglePlusG } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";

function Header() {
  const [open, setopen] = useState(false);
  return (
    <>
      <div
        className="fixed w-full z-50"
        style={{
          background: "linear-gradient(to left, #213448, #3e4160)",
          color: "white",
          padding: "10px 0",
        }}
      >
        <div className="hidden lg:flex lg:justify-between px-20 py-1 ">
          <div className="flex justify-between gap-x-10">
            <p className="text-[14px] font-semibold">+(123) 1234-567-8901</p>
            <p className="text-[14px] font-semibold"> info@domain.com</p>
            <p className="text-[14px] font-semibold">
              Mon - Sat 8:00 - 17:30, Sunday - CLOSED
            </p>
          </div>

          <div className="social flex justify-center items-center gap-x-8">
            <IoLogoTwitter className="text-1xl hover:text-red-400 cursor-pointer duration-700 hover:scale-x-[-1]" />
            <FaFacebookF className="text-1xl hover:text-red-400 cursor-pointer duration-700 hover:scale-x-[-1]" />
            <FaLinkedinIn className="text-1xl hover:text-red-400 cursor-pointer duration-700 hover:scale-x-[-1]" />
            <FaGooglePlusG
              className="text-2xl hover:text-red-400 cursor-pointer duration-700 hover:scale-x-[-1]
"
            />
          </div>
        </div>
        <hr className="my-3 opacity-15 hidden lg:block" />

        <div className="header-nav flex justify-between  px-2 lg:px-20 py-1 relative">
          <div className="logo">
            <img src={logo} alt="" className="w-40 lg:w-60" />
          </div>
          <div className="navbar flex items-center">
            <ul className=" hidden lg:flex lg:justify-center gap-x-6 items-center">
              <li>
                <NavLink
                  to="/"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  About
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/projects"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Projects
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Services
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/blog"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Blog
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/pages"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Pages
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="hidden lg:flex items-center">
            <button className="px-4 py-3 uppercase text-[14px]  tracking-wide font-semibold bg-[#ff5f13] rounded-lg">
              Contact Now
            </button>
          </div>
          <div className="w-3/4 bg-[#44444E] p-2  absolute top-8 my-2 right-2 lg:hidden">
            <div className="flex justify-end items-end">
              <button
                onClick={() => setopen(!open)}
                className="flex uppercase justify-center items-center bg-black p-2 gap-x-1"
              >
                menu <TiThMenu />{" "}
              </button>
            </div>
            {open && (
              <ul className=" ">
                <li>
                  <NavLink
                    to="/"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/about"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    About
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/projects"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Projects
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/services"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Services
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/blog"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Blog
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/pages"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Pages
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/contact"
                    className="text-[14px] tracking-wide font-semibold hover:text-[#ff5f13]"
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
