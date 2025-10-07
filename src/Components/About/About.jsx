import React from "react";
import about_bg from "./images/about.jpg";
import safe_1 from "./Images/safe_in.png.webp";

function About() {
  return (
    <>
      {/* ------------------- HERO SECTION ------------------- */}
      <div
        className="w-full h-[70vh] lg:h-screen bg-center bg-no-repeat bg-cover flex flex-col justify-center"
        style={{
          backgroundImage: `url(${about_bg})`,
          paddingTop: "150px",
        }}
      >
        <div>
          <h2 className="uppercase text-3xl lg:text-6xl text-white font-extrabold ps-4 lg:ps-24">
            About us
          </h2>
          <p className="ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold flex items-center gap-3">
            <hr className="w-20 h-[2px] bg-[#ff5f13] border-none" />
            Home / Products
          </p>
        </div>
      </div>

      {/* ------------------- ABOUT SECTION ------------------- */}
      <section className="flex w-full flex-col lg:flex-row justify-between my-32 gap-y-8 lg:gap-x-4">
              <div className="flex flex-col justify-center items-start w-full lg:w-1/2 px-4 ">
                {/* Heading section */}
                <div className="relative inline-block">
                  {/* Back text */}
                  <span
                    className="absolute top-0 left-0 text-6xl lg:text-[120px] font-extrabold z-10 opacity-10 uppercase"
                    style={{
                      WebkitTextStroke: "1px black",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    aboutus
                  </span>
      
                  {/* Front text */}
                  <span className="relative block text-[40px] lg:text-[80px] font-extrabold z-20 uppercase text-black  lg:mt-6 mt-4  ps-4  font-bebas tracking-widest">
                    who are you
                  </span>
                </div>
      
                {/* Paragraph */}
                <p className="mt-8 text-sm lg:text-base font-semibold text-gray-700 leading-relaxed max-w-lg">
                  Mollit anim laborum duis au dolor in voluptcate velit ess cillum
                  dolore eu lore dsu quality mollit anim laborumuis au dolor in
                  voluptate velit cillu.
                </p>
                <p className="mt-8 text-sm lg:text-base text-gray-700 leading-relaxed max-w-lg">
                  Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate
                  velit esscillumlore eu quife nrulla parihatur. Excghcepteur
                  sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt
                  mollitemnth incididbnt ut;o5tu layjobore mofllit anim.
                </p>
                <button className="relative mt-8 px-8 py-4 uppercase text-[14px] text-white tracking-wide font-semibold bg-[#ff5f13] rounded-md overflow-hidden group">
                  <span className="absolute left-0 top-0 h-full w-0 bg-[#ff9a66] transition-all duration-500 ease-out group-hover:w-full z-0"></span>
      
                  {/* Button text (stays on top) */}
                  <span className="relative z-10">Read More</span>
                </button>
              </div>
      
              <div className="about-image lg:basis-1/2 ">
                <div className=" relative ">
                  <img
                    src={safe_1}
                    alt=""
                    className="w-full  object-cover relative "
                  />
                  <div className="box flex justify-center items-center gap-y-2 flex-col w-[160px] h-[100px] lg:w-[180px] lg:h-[230px] bg-blue-900 text-white absolute bottom-0 left-0 z-20 rounded-tr-2xl">
                    <h2 className="lg:text-6xl text-3xl  font-bold">1994</h2>
                    <p className="uppercase text-1xl lg:text-2xl">since</p>
                  </div>
                </div>
              </div>
            </section>
    </>
  );
}

export default About;
