import React from "react";
import about_bg from "./images/about.jpg";
import blog1 from "./images/blog_1.webp";
import blog2 from "./images/blog_2.webp";
import blog3 from "./images/blog_3.webp";


function Blog() {
  const blogs = [
    {
      img: blog1,
      title: "How Technology Shapes the Future",
      date: "October 5, 2025",
      desc: "Exploring how emerging technologies like AI, blockchain, and IoT are changing the way we live and work.",
    },
    {
      img: blog2,
      title: "Design Trends to Watch in 2025",
      date: "September 28, 2025",
      desc: "A look at modern design principles and color schemes that dominate 2025’s digital aesthetics.",
    },
    {
      img: blog3,
      title: "Why Responsive Websites Matter",
      date: "September 15, 2025",
      desc: "Learn why responsiveness is a core requirement for every modern website and how to achieve it with Tailwind CSS.",
    },
  ];

  return (
    <>

      {/* -------- Header Section -------- */}
         <div
                  className="w-full h-[70vh] lg:h-screen bg-center bg-no-repeat bg-cover flex flex-col justify-start lg:justify-center"
                  style={{
                    backgroundImage: `url(${about_bg})`,
                    paddingTop: "150px",
                  }}
                >
                  <div>
                    <h2 className="uppercase text-3xl lg:text-6xl text-white font-extrabold ps-4 lg:ps-24">
                     Our Blog
                    </h2>
                    <p className="ps-4 lg:ps-24 mt-8 uppercase text-[#ff5f13] text-[14px] font-bold flex items-center gap-3">
                      <hr className="w-20 h-[2px] bg-[#ff5f13] border-none" />
                      Home / Blog
                    </p>
                  </div>
                </div>
      

      {/* -------- Blog Section -------- */}
      <section className="py-20 px-6 lg:px-24 bg-gray-50">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-[#ff5f13] uppercase text-sm font-semibold tracking-widest">
            Our Articles
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold uppercase text-gray-800 mt-4">
            Latest News & Updates
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((item, index) => (
            <div
              key={index}
              className="bg-white  overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[250px] object-cover"
              />
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-[#ff5f13] transition">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>
                <button className="text-[#ff5f13] uppercase text-sm font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Blog;
