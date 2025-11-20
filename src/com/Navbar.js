"use client";
import Link from 'next/link'
import React, { useState } from 'react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/">
              <img
                src="/Australian V1@4x.png"
                alt="SimplyFunded Logo"
                className="w-50 h-30 object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              Home
            </Link>
            <Link 
              href="product" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              Product
            </Link>
            <Link 
              href="about" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              About Us
            </Link>
            <Link 
              href="faq" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              FAQ
            </Link>
            <Link 
              href="contact" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              Contact Us
            </Link>
            <Link 
              href="blog" 
              className="text-[#1E1F47] hover:text-[#4D7FFF] font-medium transition-colors duration-300"
            >
              Blogs
            </Link>
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/apply"
              className="bg-[#2B5FCC] hover:bg-[#4D7FFF] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-[#1E1F47] hover:text-[#4D7FFF] focus:outline-none focus:text-[#4D7FFF] transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                // Close icon
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger icon
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-3 bg-white shadow-lg">
          <Link 
            href="/" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            href="product" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Product
          </Link>
          <Link 
            href="about" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
          <Link 
            href="faq" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            FAQ
          </Link>
          <Link 
            href="contact" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </Link>
          <Link 
            href="blog" 
            className="block text-[#1E1F47] hover:text-[#4D7FFF] font-medium py-2 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Blogs
          </Link>
          <Link
            href="/apply"
            className="block bg-[#2B5FCC] hover:bg-[#4D7FFF] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl text-center mt-4"
            onClick={() => setIsMenuOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar