import React, { useEffect } from "react";
import { FaCoffee, FaHandshake, FaTree } from "react-icons/fa";
import Aos from "aos";
import "aos/dist/aos.css";

function Projects() {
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
        className="text-center py-16 bg-gradient-to-r from-yellow-400 to-green-600 text-white"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mt-10">Our Projects</h1>
          <p className="mt-3 text-lg">We serve great taste</p>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 data-aos="fade-up" className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
          What We Do
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div
            className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition"
            data-aos="fade-right"
          >
            <div className="flex justify-center mb-6">
              <span className="p-6 rounded-full bg-green-100 text-green-600 text-4xl">
                <FaTree />
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-green-700">
              Afforestation
            </h3>
            <p className="text-gray-600 leading-relaxed">
              By incorporating trees into coffee farming practices, we achieve
              multiple benefits that enhance both the quality and quantity of
              coffee production.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition"
            data-aos="fade-up"
          >
            <div className="flex justify-center mb-6">
              <span className="p-6 rounded-full bg-yellow-100 text-yellow-600 text-4xl">
                <FaHandshake />
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-yellow-600">
              Job Opportunities
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Our rehabilitation projects not only rejuvenate the land but also
              create meaningful job opportunities for local communities.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition"
            data-aos="fade-left"
          >
            <div className="flex justify-center mb-6">
              <span className="p-6 rounded-full bg-brown-100 text-brown-600 text-4xl">
                <FaCoffee />
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-brown-600">
              Coffee & Spice Development
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Our dedication to excellence ensures that every cup of coffee you
              enjoy is crafted with the utmost care and precision.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
