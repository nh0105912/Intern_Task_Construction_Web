import React from "react";
import about_bg from "./images/about.jpg";
import icon from './images/icon.png'
import ContactSection from "./ContactSection";

function Contact() {
  return (
    <>
      <div
        className="w-full h-[70vh] lg:h-screen bg-center bg-no-repeat bg-cover flex flex-col justify-start lg:justify-center"
        style={{
          backgroundImage: `url(${about_bg})`,
          paddingTop: "150px",
        }}
      >
        <div>
          <h2 className="uppercase text-3xl lg:text-6xl text-white font-extrabold ps-4 lg:ps-24">
            Contact us
          </h2>
          <p className="ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold flex items-center gap-3">
            <hr className="w-20 h-[2px] bg-[#ff5f13] border-none" />
            Home / contact
          </p>
        </div>
      </div> 

      {/* -------------------------------- cantact section ----------------------------- */}

      <div className="  my-20  w-[80%]  mx-auto">
        <div className="bg-slate-100 px-8 text-center lg:w-[1000px] h-[80vh] flex flex-col lg:flex-row justify-center items-center ">
          <div className="flex justify-center items-center flex-col">
            <img src={icon} alt="" />
            <p className="text-2xl capitalize">Oops! Something went wrong.</p>
            <p className="text-[15px]">This page didn't load Google Maps correctly. See the JavaScript console for technical details.</p>
          </div>
        </div>
          <ContactSection/>
       
      </div>
    </>
  );
}

export default Contact;
