"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play, CheckCircle, TrendingUp, Clock, Shield, Users, DollarSign, FileText, Phone, Zap, ArrowRight, Briefcase, Cpu, Wallet, Boxes } from 'lucide-react';
import Link from 'next/link';

export default function SimplyFundedLanding() {
  const [isPaused, setIsPaused] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fast and Simple Online Application",
      description: "Apply in under a minute. No lengthy paperwork"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Flexible Options for Every Business Type",
      description: "All credit profiles considered"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Funding from $5,000 to $200,000",
      description: "Loan terms from 3 to 12 months"
    },
     {
      icon: <Zap className="w-8 h-8" />,
      title: "Same-Day Approvals and Funding",
      description: "Get your business moving faster with SimplyFunded"
    }
  ];

  const benefits = [
    {
        icon: <Wallet  className="w-12 h-12" />,
        title: "Cash Flow Support",
      subtitle: "Cover day-to-day expenses, pay suppliers, or manage seasonal fluctuations without stress.",
      color: "#2B5FCC"
    },
    {
      icon: <Boxes  className="w-12 h-12" />,
      title: "Stock & Inventory",
      subtitle: "Purchase additional stock or materials to meet demand and increase sales.",
      color: "#2B5FCC"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Expansion & Growth",
      subtitle: "Hire staff, open a new location, or invest in marketing to grow your business.",
       color: "#2B5FCC"
    },
     {
      icon: <Cpu  className="w-12 h-12" />,
      title: "Equipment & Technology",
      subtitle: "Upgrade machinery, software, or tools to improve efficiency and productivity.",
       color: "#2B5FCC"
    },
     {
      icon: <Briefcase  className="w-12 h-12" />,
      title: " Business Opportunities",
      subtitle: "Seize new contracts, projects, or investment opportunities without waiting for traditional finance.",
       color: "#2B5FCC"
    }
  ];

  const supportFeatures = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Dedicated SME Support",
      subtitle: "Built for Your Business",
      description: "At SimplyFunded, we specialize in providing dedicated support for SMEs, understanding the unique challenges smaller businesses face. Our expert team is here to help businesses like yours thrive with tailored funding solutions and personalized guidance.",
      color: "#2B5FCC"
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Personalised Service",
      subtitle: "Funding Tailored to You",
      description: "At SimplyFunded, we offer a personalised service designed to meet your business's unique needs. Our team of financial loan experts works closely with you to craft the best funding solution for your circumstances, ensuring the support your business deserves.",
       color: "#2B5FCC"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Low-Barrier Approval Process",
      subtitle: "Funding Made Accessible",
      description: "At SimplyFunded, we simplify the process with a low-barrier approval system. Our unsecured business loans are designed for non-homeowners and SMEs with limited collateral, removing the complexities of traditional financing.",
       color: "#2B5FCC"
    }
  ];

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Poppins, sans-serif', background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>

      {/* Hero Section */}
   {/* Hero Section */}
<div
  className="
    relative overflow-hidden bg-cover bg-center bg-no-repeat
    min-h-[600px]

    bg-[url('/mainimgmobile.png')]   /* mobile / default */
    lg:bg-[url('/mainimg.png')]      /* desktop and up */
  "
>

  {/* Optional dark overlay for contrast */}
  <div className="absolute inset-0 "></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Text Section */}
      <div className="space-y-6 relative z-10">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Fast, Flexible Business Loans for Australian SMEs
        </h1>

        <h2 className="text-2xl lg:text-3xl font-semibold" style={{ color: '#3B9FDC' }}>
          Funding delivered faster, direct from the lender
        </h2>

        <p className="text-lg max-w-xl leading-relaxed" style={{ color: '#F8F8FF' }}>
          Get $5,000 to $200,000 in as little as 24 hours with SimplyFunded&apos;s fast and flexible business loans.
        </p>

        <ul className="space-y-3 text-base" style={{ color: '#F8F8FF' }}>
          <li className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" style={{ color: '#3B9FDC' }} />
            Quick and easy application process
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" style={{ color: '#3B9FDC' }} />
            All credit profiles are considered
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" style={{ color: '#3B9FDC' }} />
            Same-day funding available
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" style={{ color: '#3B9FDC' }} />
            Dedicated Account Support
          </li>
        </ul>

        <Link href="/apply">
          <button
            className="text-white px-8 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
            style={{ background: '#0B0B14' }}
          >
            Apply Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </Link>
      </div>

      {/* Image Section */}
      {/* <div className="relative w-full h-96 flex items-center justify-center gap-6 z-10">
        <Image
          src="/opp (2).png"
          alt="Business Loan Illustration"
          width={420}
          height={420}
          className="mb-14 object-contain drop-shadow-2xl"
        />
      </div> */}
    </div>
  </div>
</div>


      {/* Intro Section */}
      <div className="bg-white py-16" style={{ fontFamily: 'Poppins, sans-serif' }}>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Heading Section */}
    <div className="text-center mb-12">
   
      <h2  style={{ color: '#0B0B14' }} className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
       Trusted Business Loan Solutions for Australian Businesses
    </h2>
      <p  style={{ color: '#0B0B14' }} className="text-white text-base md:text-lg mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
        Getting the right business loan in Australia doesn’t have to be complicated. Whether you’re a small business needing a cash flow boost, or an established company planning to grow, SimplyFunded makes it easy to access the funds you need to reach your goals.
      </p>
    </div>

    {/* Features Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
      {features.map((feature, index) => (
        <div
          key={index}
          className="p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow"
          style={{
            background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)',
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          <div
            className="mb-4 flex justify-center"
            style={{ color: '#2B5FCC' }}
          >
            {feature.icon}
          </div>
          <h3
            className="text-xl font-bold mb-2"
            style={{ color: '#0B0B14' }}
          >
            {feature.title}
          </h3>
          <p style={{ color: '#1E1F47' }}>{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Working Capital Section */}
   <div className="py-24" style={{ background: '#0B0B14' }}>
  <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center">
    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
      Working Capital for your Business
    </h2>
    <p className="text-white text-base md:text-lg mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
      At SimplyFunded, we understand that every business is unique and so are its financial needs. 
      That&apos;s why we&apos;ve designed our loans to be fast, flexible, and fair, helping Australian
      businesses thrive without the red tape.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {[
        {
          title: '✅ Fast Approvals',
          desc: 'Get a decision within hours and access your funds as soon as the same day.'
        },
        {
          title: '✅ Flexible Repayments',
          desc: 'Choose a repayment plan that works with your cash flow, not against it.'
        },
        {
          title: '✅ No Hidden Fees',
          desc: ' What you see is what you get. Transparent pricing with no surprises.'
        },
        {
          title: '✅ Personalised Support',
          desc: 'Your dedicated account manager is here to guide you every step of the way.'
        }
      ].map((item, index) => (
        <div
          key={index}
          className="p-2 rounded-2xl transition-all duration-300 hover:scale-105"
          style={{
            background: 'rgba(43, 95, 204, 0.1)',
            backdropFilter: 'blur(12px)'
          }}
        >
          <p className="text-lg md:text-xl font-semibold mb-1" style={{ color: '#3B9FDC' }}>
            {item.title}
          </p>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: '#F8F8FF', opacity: 0.9 }}>
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Benefits Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-extrabold mb-12 text-center" style={{ color: '#0B0B14' }}>
            Ways Australian Businesses Benefit from Our Loans
          </h2>
          <div className="space-y-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-6 items-start p-8 rounded-2xl shadow-lg" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
                <div style={{ color: benefit.color }}>
                  {benefit.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: '#0B0B14' }}>{benefit.title}</h3>
                  <p className="font-semibold mb-3" style={{ color: benefit.color }}>{benefit.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Support Features Section */}
      <div className="py-16" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {supportFeatures.map((feature, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-6 items-start bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: '#0B0B14' }}>{feature.title}</h3>
                  <p className="font-semibold mb-3" style={{ color: feature.color }}>{feature.subtitle}</p>
                  <p className="leading-relaxed" style={{ color: '#1E1F47' }}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

        <div style={{ background: 'linear-gradient(to bottom, white, #F5F5F5)' }}>
      {/* CTA Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-extrabold text-white mb-6">
            Ready to Grow Your Business?
          </h3>
          <p className="text-lg mb-4" style={{ color: '#F8F8FF' }}>
            Getting the right funding has never been easier. SimplyFunded provides fast,
            flexible loans tailored for Australian businesses of all sizes.
          </p>
          <p className="text-lg mb-6" style={{ color: '#F8F8FF' }}>
            Apply in minutes. Access funds fast. Whether you need <span className="font-semibold">$5,000</span> or <span className="font-semibold">$200,000</span>,
            we make the process simple so you can focus on what matters most.
          </p>
          <h4 className="text-2xl font-semibold text-white mb-10">
            Why Wait? Your Business Deserves Fast Funding.
          </h4>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="bg-white px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105" style={{ color: '#2B5FCC' }}>
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>

    {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6" style={{ background: 'rgba(11, 11, 20, 0.98)', backdropFilter: 'blur(10px)' }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. 
                  By clicking &quot;Accept All&quot;, you consent to our use of cookies. 
                  <a href="#" className="underline ml-1" style={{ color: '#3B9FDC' }}>Learn more</a>
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <button 
                  onClick={() => setShowCookieBanner(false)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition hover:opacity-80"
                  style={{ background: 'transparent', border: '2px solid #3B9FDC', color: '#3B9FDC' }}
                >
                  Decline
                </button>
                <button 
                  onClick={() => setShowCookieBanner(false)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition hover:shadow-lg transform hover:scale-105"
                  style={{ background: '#3B9FDC', color: 'white' }}
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}