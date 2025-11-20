import React from 'react';
import { Briefcase, DollarSign, Clock, Link } from 'lucide-react';

export default function SimplyFundedCTASection() {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50">
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-black text-white mb-6">
            Ready to Grow Your Business?
          </h3>
          <p className="text-white/90 text-lg mb-4">
            Getting the right funding has never been easier. SimplyFunded provides fast,
            flexible loans tailored for Australian businesses of all sizes.
          </p>
          <p className="text-white/90 text-lg mb-6">
            Apply in Minutes. Access Funds Fast. Whether you need <span className="font-semibold">$5,000</span> or <span className="font-semibold">$100,000</span>,
            we make the process simple so you can focus on what matters most — growing your business.
          </p>
          <h4 className="text-2xl font-semibold text-white mb-10">
            Why Wait? Your Business Deserves Fast Funding.
          </h4>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply">
            <button className="bg-white hover:bg-gray-100 text-blue-700 px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105">
              Apply Now
            </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
