import React from 'react'
import about_bg from "./images/about.jpg";
import { galleryItems } from "../Home/data";

function Project() {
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
               Our projects
              </h2>
              <p className="ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold flex items-center gap-3">
                <hr className="w-20 h-[2px] bg-[#ff5f13] border-none" />
                Home / Projects
              </p>
            </div>
          </div>

          {/* carts */}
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
    </>
  )
}

export default Project