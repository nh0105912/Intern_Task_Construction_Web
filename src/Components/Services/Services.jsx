import React from "react";
import about_bg from "./images/about.jpg";
import service_1 from "./Images/servicess1.png.webp";
import service_2 from "./Images/servicess2.png.webp";
import service_3 from "./Images/servicess3.png.webp";
import service_4 from "./Images/servicess4.webp";
import service_5 from "./Images/servicess5.webp";
import service_6 from "./Images/servicess6.webp";

function Services() {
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
            Our services
          </h2>
          <p className="ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold flex items-center gap-3">
            <hr className="w-20 h-[2px] bg-[#ff5f13] border-none" />
            Home / services
          </p>
        </div>
      </div>

      {/* carts */}
      <div className="w-full lg:w-5/6 lg:mx-auto my-32 lg:my-16">
        <div style={{ position: "relative", display: "inline-block" }}>
          {/* Back text */}
          <span
            className="absolute top-0 left-0 text-7xl lg:text-[120px] font-[1000] z-10 opacity-10 uppercase"
            style={{
              WebkitTextStroke: "1px black", // outline thickness & color
              WebkitTextFillColor: "transparent",
            }}
          >
            Services
          </span>

          {/* Front text */}
          <span className="relative  lg:top-6 top-8 text-[35px] lg:text-[80px] font-[1000] z-20 uppercase text-black ps-4  font-bebas tracking-widest">
            our Services
          </span>
        </div>
      </div>
      {/* Services Section  cards   */}

      <div className="main flex lg:flex-row flex-col gap-y-8 justify-center items-center lg:gap-x-8  w-5/6  mx-auto lg:h-screen">
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_1}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_2}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_3}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
      </div>
      <div className="main flex lg:flex-row flex-col gap-y-8 justify-center items-center lg:gap-x-8  w-5/6  mx-auto lg:h-screen">
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_4}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_5}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
        <div className="card bg-[#F5F5F5] w-[400px] h-[500px] relative overflow-hidden border-b-2 border-red-500 border-solid">
          <div className="image w-full h-3/5">
            <img
              src={service_6}
              alt=""
              className="w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
            />
          </div>

          <div className="text">
            <h2
              className="w-[90%] mx-auto text-[25px] font-bold py-4 
                             hover:text-red-500 hover:cursor-pointer 
                             transition-colors duration-300 ease-in-out"
            >
              Engineering techniques & implementation
            </h2>
            <span className="capitalize  ml-8 text-[20px] font-semibold">
              read more
            </span>
            <button className=" ml-4 text-[25px]  hover:bg-red-500 px-2 hover:text-white">
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
