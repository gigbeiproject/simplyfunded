"use client";
import React, { useState } from 'react';
import { Zap, Shield, Clock, CheckCircle, FileText, Phone, DollarSign, TrendingUp, Briefcase, Home, Users, Package, Wrench, BarChart3, AlertCircle, PiggyBank, ChevronRight, Award, Target, Coins } from 'lucide-react';
import Link from 'next/link';
import emailjs from '@emailjs/browser';
export default function ProductPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    mobilePhone: '',
    monthlyTurnover: '',
    abn:'',
    loanAmount: '',
    websiteUrl: '',
    streetAddress: '',
    consent: false
  });

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.consent) {
    alert("Please agree to the data processing consent.");
    return;
  }

  try {
    const templateParams = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      businessName: formData.businessName,
      email: formData.email,
      mobilePhone: formData.mobilePhone,
      monthlyTurnover: formData.monthlyTurnover,
      loanAmount: formData.loanAmount,
      abn: formData.abn,
      websiteUrl: formData.websiteUrl,
      streetAddress: formData.streetAddress,
    };

    const response = await emailjs.send(
      "service_koqjwnp",
      "template_imwzjul",
      templateParams,
      "xW2L1T7wdw65yMAcF"
    );

    console.log("Email Sent!", response.status);
    alert("Application submitted successfully!");
  } catch (error) {
    console.error("Error sending email:", error);
    alert("Failed to send application. Try again.");
  }
};


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const fundingStreams = [
    { icon: <Briefcase className="w-6 h-6" />, name: "Working Capital", color: "#2B5FCC" },
    { icon: <Home className="w-6 h-6" />, name: " ATO Payments", color: "#4D7FFF" },
    { icon: <Users className="w-6 h-6" />, name: "Wages / Salaries", color: "#3B9FDC" },
    { icon: <Package className="w-6 h-6" />, name: "Stock Purchases", color: "#2E4FFF" },
    { icon: <Wrench className="w-6 h-6" />, name: "Refurbishment & Renovation", color: "#2B5FCC" },
    { icon: <Target className="w-6 h-6" />, name: "New Contracts & Expansion", color: "#4D7FFF" },
    { icon: <Wrench className="w-6 h-6" />, name: "Plant & Machinery", color: "#3B9FDC" },
    { icon: <BarChart3 className="w-6 h-6" />, name: "Marketing Campaigns", color: "#2E4FFF" },
    { icon: <AlertCircle className="w-6 h-6" />, name: "Unexpected Bills", color: "#2B5FCC" },
    { icon: <PiggyBank className="w-6 h-6" />, name: "Cashflow Buffer", color: "#4D7FFF" }
  ];

  const features = [
    {
      icon: <Clock className="w-12 h-12" />,
      title: "24-Hour Funding",
      description: "Receive funds directly in your business bank account within 24 hours"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Fast Approvals",
      description: "Quick decision process designed for Australian businesses"
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Flexible Terms",
      description: "Repayment plans tailored to match your cash flow"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "No Hidden Fees",
      description: "Transparent pricing with clear terms. What you see is what you get"
    }
  ];

  const process = [
    {
      icon: <FileText className="w-10 h-10" />,
      title: "Quick and Easy Application",
      description: "Apply online in less than a minute. Just enter your business name, contact details, and funding requirements.",
      step: "01",
      color: "#2B5FCC"
    },
    {
      icon: <Phone className="w-10 h-10" />,
      title: "Funding Support Call",
      description: "Our team will contact you to confirm your needs and guide you through the application process.",
      step: "02",
      color: "#4D7FFF"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Fast Underwriting",
      description: "We review your application quickly to determine the loan amount that best supports your growth.",
      step: "03",
      color: "#3B9FDC"
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: "Funds Delivered",
      description: "Receive business funding directly in your bank account, often within 24 hours.",
      step: "04",
      color: "#2E4FFF"
    }
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(77, 127, 255, 0.15)' }}></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(59, 159, 220, 0.1)', animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2" style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)' }}>
                  <Award className="w-4 h-4" />
                  Our Product
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Fast & Flexible Business Loans for Australian Businesses
              </h1>
              <p className="text-2xl font-semibold" style={{ color: '#3B9FDC' }}>
                Get Funded in 24 Hours
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#F8F8FF' }}>
                At SimplyFunded, we provide quick, simple and flexible funding solutions tailored to Australian small and medium-sized businesses. Whether you need a small business loan, unsecured business loan, or working capital, our fast approval process ensures you can access funds within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/apply" className="bg-white px-8 py-4 rounded-full text-lg font-bold transition shadow-2xl hover:shadow-3xl transform hover:scale-105 flex items-center justify-center gap-2" style={{ color: '#2B5FCC' }}>
                  Get Funded Today!
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl p-8 border shadow-2xl" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-6 text-center transform hover:scale-105 transition">
                    <Clock className="w-12 h-12 mx-auto mb-3" style={{ color: '#2B5FCC' }} />
                    <p className="text-3xl font-extrabold" style={{ color: '#0B0B14' }}>24hrs</p>
                    <p className="text-sm" style={{ color: '#1E1F47' }}>Fast Funding</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 text-center transform hover:scale-105 transition">
                    <DollarSign className="w-12 h-12 mx-auto mb-3" style={{ color: '#2B5FCC' }} />
                    <p className="text-3xl font-extrabold" style={{ color: '#0B0B14' }}>$200k</p>
                    <p className="text-sm" style={{ color: '#1E1F47' }}>Up To</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 text-center transform hover:scale-105 transition">
                    <Shield className="w-12 h-12 mx-auto mb-3" style={{ color: '#2B5FCC' }} />
                    <p className="text-3xl font-extrabold" style={{ color: '#0B0B14' }}>100%</p>
                    <p className="text-sm" style={{ color: '#1E1F47' }}>Secure</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 text-center transform hover:scale-105 transition">
                    <Zap className="w-12 h-12 mx-auto mb-3" style={{ color: '#2B5FCC' }} />
                    <p className="text-3xl font-extrabold" style={{ color: '#0B0B14' }}>Fast</p>
                    <p className="text-sm" style={{ color: '#1E1F47' }}>Approval</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Key <span style={{ color: '#2B5FCC' }}>Benefits</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#1E1F47' }}>
              Fast, flexible, and transparent funding solutions designed for Australian businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="rounded-2xl p-2 text-center hover:shadow-xl transition-all transform hover:-translate-y-2 border" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)', borderColor: '#F5F5F5' }}>
                <div className="mb-4 flex justify-center" style={{ color: '#2B5FCC' }}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#0B0B14' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#1E1F47' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Streams Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Funding for <span style={{ color: '#2B5FCC' }}>Every Business Need</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#1E1F47' }}>
              We provide fast, flexible funding solutions for a variety of business requirements
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {fundingStreams.map((stream, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-white" style={{ background: stream.color }}>
                  {stream.icon}
                </div>
                <h3 className="text-lg font-bold transition-colors" style={{ color: '#0B0B14' }}>
                  {stream.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Our <span style={{ color: '#2B5FCC' }}>Process</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#1E1F47' }}>
              Getting your business funded is simple and transparent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className="relative rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border group"
                style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, white 100%)', borderColor: '#F5F5F5' }}
              >
                <div className="absolute -top-6 -left-6 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform" style={{ background: step.color }}>
                  <span className="text-2xl font-extrabold text-white">{step.step}</span>
                </div>

                <div className="ml-12 mb-6">
                  <div className="inline-flex p-4 rounded-2xl text-white" style={{ background: step.color }}>
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4" style={{ color: '#0B0B14' }}>
                  {step.title}
                </h3>
                <p className="leading-relaxed" style={{ color: '#1E1F47' }}>
                  {step.description}
                </p>

                {index < process.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8" style={{ color: '#3B9FDC' }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form & Eligibility Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Apply for <span style={{ color: '#2B5FCC' }}>Funding</span>
            </h2>
            <p className="text-xl" style={{ color: '#1E1F47' }}>
              Get started in less than a minute
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Eligibility Criteria */}
            <div className="lg:col-span-1">
              <div className="rounded-3xl p-8 shadow-2xl sticky top-8" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
                <h3 className="text-3xl font-extrabold text-white mb-6">
                  Eligibility Criteria
                </h3>

                <div className="space-y-6">
                  <div className="rounded-2xl p-6 border" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <div className="text-5xl mb-3">📅</div>
                    <p className="text-sm mb-2" style={{ color: '#F8F8FF', opacity: 0.9 }}>Minimum Trading History</p>
                    <p className="text-2xl font-extrabold text-white mb-1">Limited Company</p>
                    <p className="text-xl text-white mb-3">6 months</p>
                    <p className="text-2xl font-extrabold text-white mb-1">Sole Trader</p>
                    <p className="text-xl text-white">12 months</p>
                  </div>

                  <div className="rounded-2xl p-6 border" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <div className="text-5xl font-bold text-[#2E4FFF] mb-3">🏦</div>

                    <p className="text-sm mb-2" style={{ color: '#F8F8FF', opacity: 0.9 }}>Minimum Monthly Revenue</p>
                    <p className="text-4xl font-extrabold text-white">$5,000</p>
                  </div>

                  <div className="rounded-2xl p-6 border" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <div className="text-5xl mb-3">💰</div>
                    <p className="text-sm mb-2" style={{ color: '#F8F8FF', opacity: 0.9 }}>Loan Range</p>
                    <p className="text-3xl font-extrabold text-white">$5K - $200K</p>
                  </div>

                  {/* <div className="rounded-2xl p-6 border" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                    <div className="text-5xl mb-3">👥</div>
                    <p className="text-sm mb-2" style={{ color: '#F8F8FF', opacity: 0.9 }}>Ownership Requirement</p>
                    <p className="text-4xl font-extrabold text-white">25%</p>
                    <p className="text-sm mt-2" style={{ color: '#F8F8FF', opacity: 0.9 }}>Minimum of the business</p>
                  </div> */}
                </div>

                {/* <div className="mt-8 text-center text-sm" style={{ color: '#F8F8FF' }}>
                  <p>✓ Apply in less than a minute</p>
                  <p>✓ Get funded in 24 hours</p>
                  <p>✓ No hidden fees</p>
                </div> */}
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      First name*
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl transition"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your first name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Last name*
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl transition"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your last name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Business name*
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl transition"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your business name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Email*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => {
                        // Allow only valid email characters
                        const val = e.target.value.replace(/[^a-zA-Z0-9@._\-]/g, '');
                        handleChange({
                          target: { name: 'email', value: val },
                        });
                      }}
                      className="w-full px-4 py-3 border rounded-xl transition bg-white text-[#0B0B14] placeholder-[#9CA3AF]"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => (e.target.style.borderColor = '#2B5FCC')}
                      onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                      placeholder="your.email@example.com"
                      inputMode="email"
                    />

                  </div>

                  <div>
                    <label
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#1E1F47' }}
                    >
                      Mobile phone number*
                    </label>
                    <input
                      type="tel"
                      name="mobilePhone"
                      value={formData.mobilePhone || '+61 '}
                      onChange={(e) => {
                        let val = e.target.value;

                        // Ensure +61 prefix stays
                        if (!val.startsWith('+61 ')) {
                          val = '+61 ' + val.replace(/^\+?61\s?/, '');
                        }

                        // Only allow digits after +61
                        val = val.replace(/(?!^\+61\s)\D/g, '');

                        // Limit total length (e.g., +61 + 9 digits)
                        if (val.length > 11) {
                          val = val.slice(0, 11);
                        }

                        handleChange({
                          target: { name: 'mobilePhone', value: val },
                        });
                      }}
                      onFocus={(e) => {
                        if (!e.target.value.startsWith('+61 ')) {
                          handleChange({
                            target: { name: 'mobilePhone', value: '+61 ' },
                          });
                        }
                        e.target.style.borderColor = '#2B5FCC';
                      }}
                      onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                      inputMode="numeric"
                      className="w-full px-4 py-3 border rounded-xl transition bg-white text-[#0B0B14] placeholder-[#9CA3AF]"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      placeholder="XXX XXX XXX"
                    />
                  </div>



                  <div>
                    <label
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#1E1F47' }}
                    >
                      Average monthly turnover*
                    </label>

                    <div className="relative">
                      {/* $ Prefix */}
                      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#1E1F47] opacity-70 font-medium">
                        $
                      </span>

                      <input
                        type="number"
                        name="monthlyTurnover"
                        value={formData.monthlyTurnover}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, ''); // Only digits
                          handleChange({
                            target: { name: 'monthlyTurnover', value: val },
                          });
                        }}
                        className="w-full pl-8 pr-4 py-3 border rounded-xl transition bg-white text-[#0B0B14] placeholder-[#9CA3AF]"
                        style={{ borderColor: '#F5F5F5', outline: 'none' }}
                        onFocus={(e) => (e.target.style.borderColor = '#2B5FCC')}
                        onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                        placeholder="5,000 minimum"
                        inputMode="numeric"
                      />
                    </div>
                  </div>


                  <div>
                    <label
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#1E1F47' }}
                    >
                      Loan amount*
                    </label>

                    <div className="relative">
                      {/* $ Prefix */}
                      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#1E1F47] opacity-70 font-medium">
                        $
                      </span>

                      <input
                        type="number"
                        name="loanAmount"
                        value={formData.loanAmount}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, ''); // Allow only digits
                          handleChange({
                            target: { name: 'loanAmount', value: val },
                          });
                        }}
                        className="w-full pl-8 pr-4 py-3 border rounded-xl transition bg-white text-[#0B0B14] placeholder-[#9CA3AF]"
                        style={{ borderColor: '#F5F5F5', outline: 'none' }}
                        onFocus={(e) => (e.target.style.borderColor = '#2B5FCC')}
                        onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                        placeholder="5,000 - 200,000"
                        inputMode="numeric"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      ABN*
                    </label>
                    <input
                      type="number"
                      name="abn"
                      value={formData.abn}
                      onChange={(e) => {
                        let val = e.target.value;

                        // Allow only digits
                        val = val.replace(/\D/g, '');

                        // Limit to 11 digits
                        if (val.length > 11) {
                          val = val.slice(0, 11);
                        }

                        handleChange({
                          target: { name: 'abn', value: val },
                        });
                      }}
                      className="w-full px-4 py-3 border rounded-xl transition bg-white text-[#0B0B14] placeholder-[#9CA3AF]"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => (e.target.style.borderColor = '#2B5FCC')}
                      onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                      placeholder="XXXXXXXXXXX"
                      inputMode="numeric"
                    />

                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Website URL
                    </label>
                    <input
                      type="url"
                      name="websiteUrl"
                      value={formData.websiteUrl}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl transition"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="https://yourwebsite.com.au"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Street address*
                    </label>
                    <input
                      type="text"
                      name="streetAddress"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-xl transition"
                      style={{ borderColor: '#F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your street address"
                    />
                  </div>

                  <div>
                    {/* not reuired submit time */}
                    <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                      Upload six months bank statements
                    </label>
                    <div className="border-2 border-dashed rounded-xl p-6 text-center transition" style={{ borderColor: '#F5F5F5' }}>
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        id="bank-statements"
                        accept=".pdf,.doc,.docx"
                      />
                      <label htmlFor="bank-statements" className="cursor-pointer">
                        <div className="mb-2" style={{ color: '#1E1F47' }}>
                          <FileText className="w-12 h-12 mx-auto mb-2" style={{ color: '#2B5FCC' }} />
                          <p className="font-semibold">Click to upload or drag and drop</p>
                          <p className="text-sm">PDF, DOC, DOCX (Max 10MB)</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="rounded-xl p-6 text-sm leading-relaxed" style={{ background: '#F5F5F5', color: '#1E1F47' }}>
                    <p className="mb-4">
                      By submitting your application, you agree to allow SimplyFunded to store and process your personal data to provide the products and services requested. You can unsubscribe at any time.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      id="consent"
                      className="mt-1 w-5 h-5 rounded"
                      style={{ accentColor: '#2B5FCC' }}
                    />
                    <label htmlFor="consent" className="text-sm" style={{ color: '#1E1F47' }}>
                      I agree to allow SimplyFunded to store and process my personal data.*
                    </label>
                  </div>

                  <div className="rounded-xl p-4 flex items-center gap-3 text-xs" style={{ background: '#F5F5F5', color: '#1E1F47' }}>
                    <Shield className="w-5 h-5 flex-shrink-0" style={{ color: '#1E1F47', opacity: 0.5 }} />
                    <div>
                      <p className="font-semibold mb-1">protected by reCAPTCHA</p>
                      <p>Privacy - Terms</p>
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full text-white px-8 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105"
                    style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20" style={{ background: '#0B0B14' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold text-white mb-6">
            Ready to Fuel Your Business Growth?
          </h2>
          <p className="text-xl mb-8" style={{ color: '#F8F8FF', opacity: 0.9 }}>
            Join hundreds of Australian businesses who trust SimplyFunded for fast, flexible funding solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="text-white px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
              Start Your Application
            </Link>
            <Link href="/contact" className="border-2 text-white px-10 py-4 rounded-full text-lg font-bold transition" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}