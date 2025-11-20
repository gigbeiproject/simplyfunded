import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <footer className="bg-white text-[#0B0B14] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Section */}
          <div>
            <img
              src="/Australian V1@4x.png"
              alt="SimplyFunded Logo"
              className="w-50 h-30 object-contain"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 text-[#0B0B14] text-base">Quick Links</h4>
            <ul className="space-y-3 text-[#1E1F47] text-sm">
              <li>
                <Link href="/" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/product" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-6 text-[#0B0B14] text-base">Resources</h4>
            <ul className="space-y-3 text-[#1E1F47] text-sm">
              <li>
                <Link href="/blog" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#4D7FFF] transition-colors duration-300">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6 text-[#0B0B14] text-base">Contact</h4>
            <p className="text-[#1E1F47] text-sm mb-4 leading-relaxed">
              232 Unley Road, Unley SA 5061, Australia
            </p>
            <p className="text-[#3B9FDC] font-semibold text-base">01642 057 445</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#F5F5F5] pt-8 space-y-3">
          <p className="text-[#1E1F47] text-xs leading-relaxed opacity-70">
            SimplyFunded is a trading name of <strong>Morley Capital Australia Ltd</strong> ABN 12 345 678 901 | ARBN 654 321 987 | Registered in England &amp; Wales No. 16670905
          </p>

          <p className="text-[#1E1F47] text-xs leading-relaxed opacity-70">
            SimplyFunded is a Direct Funder. <br />
          </p>

          <p className="text-[#1E1F47] text-xs leading-relaxed opacity-70">
            We manage personal information in accordance with the <strong>Privacy Act 1988 (Cth)</strong> and the Australian Privacy Principles.
          </p>

          <p className="text-[#1E1F47] text-xs opacity-70">
            © 2025 <strong>Morley Capital Australia Ltd T/A SimplyFunded.</strong> All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
