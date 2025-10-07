import React from "react";
import about_bg from "./images/about.jpg";
import blog1 from "./images/blog_1.webp";
import blog2 from "./images/blog_2.webp";
import blog3 from "./images/blog_3.webp";

function Pages() {
  return (
    <>
      {/* ---------------- Header Section ---------------- */}
      <div
        className="w-full h-[70vh] lg:h-screen bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${about_bg})`,
          paddingTop: "150px",
        }}
      >
        <div>
          <h2 className="uppercase text-3xl lg:text-6xl text-white font-extrabold lg:translate-y-32 ps-4 lg:ps-24">
            Our Pages
          </h2>
          <p className="lg:translate-y-32 ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold">
            <hr className="w-20 h-[2px] bg-[#ff5f13] inline-block" />{" "}
            &nbsp;&nbsp;Home / Pages
          </p>
        </div>
      </div>

      {/* ---------------- Content Section ---------------- */}
      <section className="py-20 px-6 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-extrabold uppercase text-gray-900">
            Explore Our Pages
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Discover a range of pages designed to give you insight into our
            services, mission, and creative work.
          </p>
        </div>

        {/* --------------- Page Cards --------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Page Card 1 */}
          <div className="relative group rounded-lg overflow-hidden shadow-lg">
            <img
              src={blog1}
              alt="Page 1"
              className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-all duration-500 flex flex-col justify-center items-center text-center px-6">
              <h3 className="text-white text-2xl font-bold uppercase">
                About Page
              </h3>
              <p className="text-gray-200 text-sm mt-2">
                Learn more about who we are and what drives us.
              </p>
              <button className="mt-4 px-6 py-2 bg-[#ff5f13] text-white text-sm uppercase font-semibold rounded-md hover:bg-[#ff7a3a] transition-all">
                Read More
              </button>
            </div>
          </div>

          {/* Page Card 2 */}
          <div className="relative group rounded-lg overflow-hidden shadow-lg">
            <img
              src={blog2}
              alt="Page 2"
              className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-all duration-500 flex flex-col justify-center items-center text-center px-6">
              <h3 className="text-white text-2xl font-bold uppercase">
                Services Page
              </h3>
              <p className="text-gray-200 text-sm mt-2">
                Explore the professional services we offer.
              </p>
              <button className="mt-4 px-6 py-2 bg-[#ff5f13] text-white text-sm uppercase font-semibold rounded-md hover:bg-[#ff7a3a] transition-all">
                Read More
              </button>
            </div>
          </div>

          {/* Page Card 3 */}
          <div className="relative group rounded-lg overflow-hidden shadow-lg">
            <img
              src={blog3}
              alt="Page 3"
              className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-all duration-500 flex flex-col justify-center items-center text-center px-6">
              <h3 className="text-white text-2xl font-bold uppercase">
                Contact Page
              </h3>
              <p className="text-gray-200 text-sm mt-2">
                Get in touch with us for collaborations or inquiries.
              </p>
              <button className="mt-4 px-6 py-2 bg-[#ff5f13] text-white text-sm uppercase font-semibold rounded-md hover:bg-[#ff7a3a] transition-all">
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Pages;
