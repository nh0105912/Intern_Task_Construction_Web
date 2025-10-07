import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaQuoteLeft, FaAngleLeft, FaAngleRight } from "react-icons/fa";

function Feedback() {
  const sliderRef = useRef(null);

  const next = () => sliderRef.current?.slickNext();
  const previous = () => sliderRef.current?.slickPrev();

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
   
  };

  const feedbackData = [
    {
      id: 1,
      name: "Jessya Inn",
      role: "Co Founder",
      feedback:
        "Mollit anim laborum. Dvcuīs aute iruxvfg dhjkolohr in re voluptate velit esscillum lore eu quife nrulla parihatur. Exchgcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollit anim laborum. Dvcuīs aute iruxvfg dhjkolohr in re voluptate velit esscillum lore eu quife nrulla parihatur.",
    },
    {
      id: 2,
      name: "Jessya Inn",
      role: "Co Founder",
      feedback:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
    },
    {
      id: 3,
      name: "Jessya Inn",
      role: "Co Founder",
      feedback:
        "Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt mollitemnth incididbnt ut;o5tu layjobore mofllit anim. Mollit anim laborum.Dvcuis aute iruxvfg dhjkolohr in re voluptate velit esscillumlore eu quife nrulla parihatur. Excghcepteur sfwsignjn.",
    },
  ];

  return (
    <section className=" text-white py-20 overflow-x-hidden ">
      <div className="max-w-6xl   lg:mx-auto px-6 lg:px-20 relative overflow-hidden">
        <Slider ref={sliderRef} {...settings}>
          {feedbackData.map((item) => (
            <div key={item.id} className="flex flex-col gap-6 ">
              <FaQuoteLeft
                className="text-6xl mb-4"
                style={{
                  WebkitTextStroke: "1px white",
                  WebkitTextFillColor: "transparent",
                }}
              />

              <p className="text-gray-300 leading-relaxed max-w-4xl">
                {item.feedback}
              </p>

              <div className="flex items-center mt-8">
                <div className="h-10 w-[2px] bg-orange-500 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-white">{item.name}</h4>
                  <p className="text-gray-400 text-sm">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Buttons */}
        <div className=" hidden lg:flex lg:justify-end lg:items-center lg:gap-4 lg:mt-4">
          <button
            onClick={previous}
            className="w-10 h-10 border text-2xl border-gray-400 rounded-full flex items-center justify-center "
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 border text-2xl border-white rounded-full flex items-center justify-center  "
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Feedback;
