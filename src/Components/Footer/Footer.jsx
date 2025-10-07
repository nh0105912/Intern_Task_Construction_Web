import React from "react";
import logo from "./images/logo.png";
import map from "./images/map-footer.webp";

function Footer() {
  return (
    <>
      <div className="bg-black w-full h-[140vh] lg:h-screen text-white mt-20 ">
        <div className="flex flex-col lg:flex-row justify-between items-start pt-32 gap-x-12  w-[80%] mx-auto  h-[50vh]">
          <div className="basis-[40%]">
            <img src={logo} alt="logo" className="mb-8 w-[170px] h-[30px]" />
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit
              adipisicing elit.
            </p>
          </div>
          <div className="basis-[30%]">
            <h1 className="mb-8 text-2xl font-bold  tracking-widest font-Teko">
              Quick Links
            </h1>
            <ul>
              <li>
                <a
                  href="#"
                  className="text-gray-400 text-[14px] mb-2 tracking-widest  block "
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 text-[14px] mb-2 tracking-widest  block "
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 text-[14px] mb-2 tracking-widest  block "
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 text-[14px] mb-2 tracking-widest  block "
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div className="basis-[30%]">
            <h2 className="mb-8 text-2xl tracking-widest font-Teko  font-bold">
              Contact
            </h2>
            <p className="text-gray-400 mb-4 text-[14px] tracking-wider">
              198 West 21th Street, Suite 721 New York,NY 10010
            </p>
            <p className="text-gray-400 mb-4 text-[14px] tracking-wider">
              Phone: +95 (0) 123 456 789
            </p>
            <p className="text-gray-400 mb-4 text-[14px] tracking-wider">
              Cell: +95 (0) 123 456 789
            </p>
          </div>
          <div className="">
            <div className="  w-[300px] mb-8">
              <input type="text" placeholder="Email Address " className=" text-center text-[15px] outline-none bg-gray-800 py-4 " />
              <button className="text-white py-4 px-5 text-1xl  font-bold uppercase bg-gray-900 ">sign up</button>
            </div>

            <img src={map} alt="logo" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
