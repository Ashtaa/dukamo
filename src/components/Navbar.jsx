import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // hamburger + close icons

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative shadow-md bg-white">
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">Logo</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="hover:text-yellow-400 transition duration-200">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-400 transition duration-200">
            About
          </Link>
          <Link to="/projects" className="hover:text-yellow-400 transition duration-200">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-yellow-400 transition duration-200">
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Absolute Mobile Nav */}
      {isOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-white shadow-md flex flex-col space-y-4 px-6 py-4 z-50">
          <Link
            to="/"
            className="hover:text-yellow-400 transition duration-200"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-400 transition duration-200"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/projects"
            className="hover:text-yellow-400 transition duration-200"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-400 transition duration-200"
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
