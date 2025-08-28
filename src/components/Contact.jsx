import React, { useEffect } from "react";
import { FaPhone } from "react-icons/fa";
import { FaLocationPin, FaMessage } from "react-icons/fa6";
import Aos from "aos";
import "aos/dist/aos.css";

function Contact() {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      easing: "ease",
      once: false,
    });
  }, []);

  return (
    <div className="bg-white">
      {/* Header */}
      <header
        data-aos="fade-up"
        className="text-center py-12 md:py-16 bg-gradient-to-r from-yellow-400 to-green-600 text-white"
      >
        <div className="px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="mt-2 sm:mt-3 text-sm sm:text-lg">
            Get in touch and let’s talk about how we can help you
          </p>
        </div>
      </header>

      {/* Main Container */}
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Contact Details */}
        <div data-aos="fade-right">
          <h1 className="text-2xl sm:text-3xl font-bold text-green-700">Let’s Talk</h1>
          <p className="mt-2 text-gray-600 text-sm sm:text-base">Contact us for more inquiry</p>

          <div className="mt-6 space-y-6">
            <div className="flex items-start gap-3">
              <FaPhone className="text-2xl text-green-600 mt-1" />
              <h3 className="text-gray-700 text-sm sm:text-base">
                +2519 xx xx xx <br /> +2519 xx xx xx
              </h3>
            </div>

            <div className="flex items-start gap-3">
              <FaMessage className="text-2xl text-green-600 mt-1" />
              <h3 className="text-gray-700 text-sm sm:text-base">ashenafisahele@gmail.com</h3>
            </div>

            <div className="flex items-start gap-3">
              <FaLocationPin className="text-2xl text-green-600 mt-1" />
              <h3 className="text-gray-700 text-sm sm:text-base">
                A.A ferensay legassion <br /> in front of Entoto hospital
              </h3>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div data-aos="fade-left">
          <p className="text-green-600 font-semibold uppercase text-sm sm:text-base">Get in Touch</p>
          <h1 className="text-2xl sm:text-3xl md:text-3xl font-bold text-gray-800 mb-6">
            Send Us Your Message & Feedbacks
          </h1>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base"
            />
            <textarea
              placeholder="Type your message..."
              rows="4"
              className="w-full p-3 sm:p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base"
            ></textarea>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-lg bg-gradient-to-r from-yellow-500 to-green-600 text-white font-semibold shadow-md hover:opacity-90 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
