import React from "react";
import { Link } from "react-router-dom";
import { FaPhone } from "react-icons/fa";
import { FaLocationPin, FaMessage } from "react-icons/fa6";

function Footer() {
  return (
    <div className="bg-gradient-to-r from-yellow-400 to-green-600 text-white px-10 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Column 1 */}
        {/* <div>
          <p className="mb-6">
            We are passionate about sourcing and exporting the world's <br />{" "}
            finest specialty coffees from the most exceptional origins.
          </p>
          <div className="flex items-start gap-3 mb-4">
            <FaPhone className="text-xl mt-1" />
            <h3>
              +2519 xx xx xx <br /> +2519 xx xx xx
            </h3>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <FaMessage className="text-xl mt-1" />
            <h3>ashenafisahele@gmail.com</h3>
          </div>
          <div className="flex items-start gap-3">
            <FaLocationPin className="text-xl mt-1" />
            <h3>
              A.A ferensay legassion <br /> infront of entoto hospital
            </h3>
          </div>
        </div>

        {/* Column 2 */}
        {/* <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <nav className="flex flex-col space-y-2">
            <Link to="/" className="hover:text-yellow-200 transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-yellow-200 transition">
              About
            </Link>
            <Link to="/projects" className="hover:text-yellow-200 transition">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-yellow-200 transition">
              Contact Us
            </Link>
          </nav>
        </div> */}

        {/* Column 3 */}
        {/* <div>
          <h3 className="text-lg font-semibold mb-4">Project Center</h3>
          <ul className="space-y-2">
            <li>Afforestation</li>
            <li>Job Opportunities</li>
            <li>Coffee & Spice Development</li>
          </ul>
        </div> */}

        {/* Column 4 (Optional - empty for now) */}
        {/* <div></div> */}
      </div>  

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-white/30 pt-6 text-center text-sm">
        © {new Date().getFullYear()} Dukamo Coffee Export. All rights reserved.
      </div>
    </div>
  );
}

export default Footer;
