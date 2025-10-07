import React, { useState } from "react";
import { Home, Phone, Mail } from "lucide-react"; // icons

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <section className="w-full py-16 px-5  bg-white">
      <div className="max-w-9xl mx-auto flex flex-col lg:flex-row  justify-between items-center gap-y-20 lg:gap-x-12 ">
        
        {/* Left Side - Form */}
        <div className="basis-[90%]">
          <h2 className="inline-block text-black text-4xl font-bold px-3 py-1 mb-8">
            Get in Touch
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Message */}
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter Message"
              rows="6"
              className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Subject */}
            <input
              type="text"
              name="subject"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            {/* Button */}
            <button
              type="submit"
              className=" text-[#ff5f13] px-8 py-3 text-xl font-semibold border-[1px] border-[#ff5f13] border-solid transition-all"
            >
              Send
            </button>
          </form>
        </div>

        {/* Right Side - Contact Info */}
        <div className="flex flex-col gap-y-8 basis-[30%]">
          {/* Address */}
          <div className="flex items-start gap-4">
            <Home className="text-gray-400 w-6 h-6" />
            <div>
              <h4 className="font-semibold text-gray-800">
                Buttonwood, California.
              </h4>
              <p className="text-gray-500 text-sm">Rosemead, CA 91770</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-4">
            <Phone className="text-gray-400  w-6 h-6" />
            <div>
              <h4 className="font-semibold text-gray-800">+1 253 565 2365</h4>
              <p className="text-gray-500 text-sm">Mon to Fri 9am to 6pm</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <Mail className="text-gray-400  w-6 h-6" />
            <div>
              <h4 className="font-semibold text-gray-800">
                support@colorlib.com
              </h4>
              <p className="text-gray-500 text-sm">
                Send us your query anytime!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
