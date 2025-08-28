import React, { useEffect } from "react";
import img from "./../img/tree.jpg";
import Aos from "aos";
import "aos/dist/aos.css";

const About = () => {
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
          <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
          <p className="mt-3 text-lg">Learn more about our mission and what we do</p>
        </div>
      </header>

      {/* Content Section */}
      <section
        data-aos="fade-left"
        className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        {/* Image */}
        <div data-aos="fade-up">
          <img
            src={img}
            alt="Tree"
            className="rounded-xl shadow-lg w-full h-auto object-cover"
          />
        </div>

        {/* Details */}
        <div className="space-y-12">
          {/* Mission */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-green-700">
              Our Mission
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              We are a passionate team committed to creating amazing experiences
              for our users. Our mission is to deliver high-quality products and
              services that solve real-world problems with creativity and
              innovation.
            </p>
          </div>

          {/* Story */}
          <div data-aos="fade-left">
            <h2 className="text-2xl md:text-3xl font-semibold text-green-700">
              Our Story
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Our journey started in 2020 with a simple goal: to make technology
              accessible and intuitive for everyone. Over time, we've grown into
              a diverse team of talented individuals who are all driven by the
              same vision.
            </p>
          </div>

          {/* Contact */}
          <div data-aos="fade-right">
            <h2 className="text-2xl md:text-3xl font-semibold text-green-700">
              Contact Us
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Have questions? Feel free to reach out to us at{" "}
              <strong>contact@ourcompany.com</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
