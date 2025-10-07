import React from "react";
import Feedback from "../Feedback/Feedback";
import { galleryItems, exportsTeam } from "./data";
import hero from "./Images/h1_hero.jpg";
import service_1 from "./Images/servicess1.png.webp";
import service_2 from "./Images/servicess2.png.webp";
import service_3 from "./Images/servicess3.png.webp";
import safe_1 from "./Images/safe_in.png.webp";

import eng_1 from "./Images/david_1.webp";
import eng_2 from "./Images/david_2.webp";

import section_bg from "./Images/section-bg2.webp";

function Home() {
  return (
    <>
      <div
        className="h-1/4 lg:h-screen bg-cover bg-center"
        style={{
          background: `linear-gradient(to right,rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className=" w-full lg:h-screen h-1/4  ">
          <div className="lg:w-[80%]  w-full lg:mx-auto px-2 py-40 ">
            <div className="py-2">
              <p className="uppercase text-[15px] font-semibold text-white">
                <span className="inline-block w-8 h-[3px] bg-red-500"></span>{" "}
                hand car wash and detailing service
              </p>
              <h1 className=" ml-6 text-4xl lg:text-9xl uppercase font-bold text-red-500 lg:pb-3">
                Advanced
              </h1>
              <h1
                className=" ml-6 lg:ml-20 text-4xl lg:text-9xl uppercase font-bold pb-4"
                style={{
                  WebkitTextStroke: "1px white", // outline thickness & color
                  WebkitTextFillColor: "transparent", // keeps inside hollow
                }}
              >
                Construction
              </h1>
              <p className="uppercase text-[15px] font-semibold text-white">
                <span className="inline-block w-8 h-[3px] bg-red-500"></span>{" "}
                our service
              </p>
            </div>
          </div>
        </div>
      </div>
      {/*-------------------------- Services Section heading   ----------*/}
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

      {/* ----------------------------ABOUT US SECTION DESGIN------------------------  */}

      <section className="flex w-full flex-col lg:flex-row justify-between  gap-y-8 lg:gap-x-4">
        <div className="flex flex-col justify-center items-start w-full lg:w-1/2 px-4 py-20">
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

      {/* ---------------------gallery section -------------- */}
      <section className="w-5/6 mx-auto py-16">
        {/* Top heading */}
        <div className="flex justify-between flex-col lg:flex-row items-start lg:items-end mb-12">
          <div className="relative inline-block">
            {/* Back Text */}
            <span
              className="absolute top-0 left-0 text-6xl lg:text-[120px] font-extrabold z-10 opacity-10 uppercase"
              style={{
                WebkitTextStroke: "1px black",
                WebkitTextFillColor: "transparent",
              }}
            >
              gallery
            </span>
            {/* Front Text */}
            <span className="relative block text-[40px] lg:text-[80px] font-extrabold z-20 uppercase text-black mt-4 lg:mt-6 ps-4 font-bebas tracking-widest">
              Our Projects
            </span>
          </div>

          <div className=" font-semibold uppercase">
            <ul className="flex justify-between items-end gap-x-4">
              <li>
                <a href="#" className=" text-[#ff5f13]">
                  Show all
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-[#ff5f13]">
                  intoroir
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-[#ff5f13]">
                  recent
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-[#ff5f13]">
                  big building
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-[#ff5f13]">
                  park
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-10">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white  overflow-hidden  relative  "
            >
              {/* Image Wrapper */}
              <div className=" overflow-hidden">
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.heading}
                  className="w-full h-[350px] object-cover "
                />

                {/* Plus Icon */}
                <span className="absolute  bottom-32 right-4 text-white bg-[#ff5f13] px-2 text-4xl pb-2 font-bold z-20">
                  {item.icon}
                </span>
              </div>

              {/* Caption */}
              <div className="px-6 py-10 bg-slate-100 group-hover:bg-blue-900  transition-colors duration-500">
                <h2 className="text-3xl font-bebas font-semibold uppercase tracking-widest  group-hover:text-white text-black">
                  {item.heading}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------Chat section----------------------------- */}
      <section
        className="w-full lg:h-[120vh] h-[70vh] flex flex-col justify-center items-start gap-y-10 bg-cover bg-center bg-no-repeat relative px-6 lg:px-60"
        style={{
          background: `url(${section_bg})`,
        }}
      >
        {/* Heading Container */}
        <div className="relative">
          {/* Back Text */}
          <span
            className="absolute top-1/2 left-0 -translate-y-1/2 text-6xl lg:text-8xl font-extrabold z-10 uppercase opacity-10 whitespace-nowrap"
            style={{
              WebkitTextStroke: "1px white",
              WebkitTextFillColor: "transparent",
            }}
          >
            let’s chat
          </span>

          {/* Front Text */}
          <span className="relative block text-[40px] lg:text-[70px] font-extrabold z-20 uppercase text-white font-bebas tracking-wide whitespace-nowrap translate-y-[30px]">
            last talk with us
          </span>
        </div>

        {/* Paragraph */}
        <p className="text-white lg:text-[20px] w-full lg:w-1/2">
          Mollit anim laborum. Dvcuis aute iruxvfg dhjkolohr in re voluptate
          velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt
          occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth
          incididbnt ut;o5tu layjobore mofllit anim.
        </p>

        {/* Button */}
        <button className="bg-white px-10 py-4 uppercase text-lg font-semibold hover:bg-[#ff5f13] hover:text-white transition-all duration-500">
          read more
        </button>
      </section>

      {/* -----------------tools section-------------------------------- */}
      <section className=" w-[90%] lg:w-[80%] mx-auto bg-[#ff5f13] py-4 h-[60vh] lg:h-40 -translate-y-10 lg:-translate-y-20 flex  flex-col lg:flex-row justify-around items-center ">
        <div className=" flex justify-between items-center gap-x-4">
          <h2 className="text-6xl text-white font-bold">34</h2>
          <div className="flex flex-col">
            <span className="text-white   text-1xl uppercase">Machinery</span>
            <span className="text-white font-semibold capitalize text-3xl">
              Tools
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center gap-x-4">
          <h2 className="text-6xl text-white font-bold">76</h2>
          <div className="flex flex-col">
            <span className="text-white  uppercase text-1xl">Machinery</span>
            <span className="text-white font-semibold capitalize text-3xl">
              Tools
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center gap-x-4">
          <h2 className="text-6xl text-white font-bold">08</h2>
          <div className="flex flex-col">
            <span className="text-white uppercase text-1xl">Machinery</span>
            <span className="text-white font-semibold capitalize text-3xl">
              Tools
            </span>
          </div>
        </div>
      </section>
      {/* --------------------teams section----------------------------- */}

      <section className="w-[80%] mx-auto">
        <div className="relative inline-block ">
          {/* Back Text */}
          <span
            className="absolute top-0 left-0 text-6xl lg:text-[120px] font-extrabold z-10 opacity-10 uppercase"
            style={{
              WebkitTextStroke: "1px black",
              WebkitTextFillColor: "transparent",
            }}
          >
            exparts
          </span>
          {/* Front Text */}
          <span className="relative block text-[40px] lg:text-[80px] font-extrabold z-20 uppercase text-black mt-4 lg:mt-6  font-bebas tracking-widest">
            Our team
          </span>
        </div>
        {/*------------------ card section--------------- */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-10 py-8">
          {exportsTeam.map((item) => (
            <div
              key={item.id}
              className="group bg-white  overflow-hidden  relative  "
            >
              <div className="overflow-hidden w-full max-w-[600px] mx-auto ">
                <img
                  src={item.img}
                  alt=""
                  className="w-full h-[350px] lg:h-[400px] object-cover transition-transform duration-300 ease-in-out transform hover:scale-105"
                />
              </div>

              <div className="py-2 ">
                <span className="text-[14px] uppercase font-bold text-[#ff5f13] ">
                  ── {item.caption}
                </span>
              </div>
              <div className="">
                <h1 className="text-1xl uppercase font-bold">{item.name}</h1>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/*--------------------------feedback section ------------------ */}
      <section
        className="w-full lg:min-h-[120vh] min-h-[70vh] flex flex-col justify-center items-start gap-y-10 bg-cover bg-center bg-no-repeat relative px-6 sm:px-10 lg:px-28 overflow-hidden"
        style={{
          background: `url(${section_bg})`,
        }}
      >
        {/* Heading Container */}
        <div className="relative w-full">
          {/* Back Text */}
          <span
            className="absolute top-1/2 left-0 -translate-y-1/2 text-6xl sm:text-7xl lg:text-8xl font-extrabold z-10 uppercase opacity-10 whitespace-nowrap"
            style={{
              WebkitTextStroke: "1px white",
              WebkitTextFillColor: "transparent",
            }}
          >
            feedback
          </span>

          {/* Front Text */}
          <span className="relative block text-[36px] sm:text-[50px] lg:text-[70px] font-extrabold z-20 uppercase text-white font-bebas tracking-wide whitespace-nowrap translate-y-[30px]">
            Testimonial
          </span>
        </div>

        {/* Feedback Section */}
        <div className="w-full mt-6 sm:mt-10">
          <Feedback />
        </div>
      </section>

      {/*----------------------- blog section --------------------------------- */}

      <section className="w-[80%] mx-auto mt-16">
        <div className="relative w-full">
          {/* Back Text */}
          <span
            className="absolute top-1/2 left-0 -translate-y-1/2 text-6xl sm:text-7xl lg:text-8xl font-extrabold z-10 uppercase opacity-10 whitespace-nowrap"
            style={{
              WebkitTextStroke: "1px black",
              WebkitTextFillColor: "transparent",
            }}
          >
            our blog
          </span>

          {/* Front Text */}
          <span className="relative block text-[36px] sm:text-[50px] lg:text-[70px] font-extrabold z-20 uppercase text-black font-bebas tracking-wide whitespace-nowrap translate-y-[30px]">
            latest news
          </span>
        </div>
        <div className="grid lg:grid-cols-2  gap-10 mt-20">
          <div className="bg-[#00235b]">
            <img src={eng_1} alt="" />
            <span className="px-6 text-gray-400 text-1xl capitalize  block mt-6">| &nbsp; &nbsp;  Porperties</span>
            <h1 className="text-3xl px-5 py-4 font-semibold hover:text-[#ff5f13] text-white capitalize ">Footprints in Time is perfect House in Kurashiki</h1>
            <a href="#" className="text-[#ff5f13] text-1xl block uppercase px-6 mb-8 py-4">Read more &gt;&gt;</a>
          </div>
          <div className="bg-[#00235b]">
            <img src={eng_2} alt="" />
            <span className="px-6 text-gray-400 text-1xl capitalize  block mt-6">|&nbsp; &nbsp;  Porperties</span>
            <h1 className="text-3xl px-5 py-4 font-semibold hover:text-[#ff5f13] text-white capitalize ">Footprints in Time is perfect House in Kurashiki</h1>
            <a href="#" className="text-[#ff5f13] text-1xl block uppercase px-6 mb-8 py-4">Read more &gt;&gt;</a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
