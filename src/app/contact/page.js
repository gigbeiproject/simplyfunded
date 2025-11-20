"use client";
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, User, Building, CheckCircle, Calendar } from 'lucide-react';
import Link from 'next/link';
import emailjs from '@emailjs/browser';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [emailError, setEmailError] = useState(false);

  const handleEmailBlur = (e) => {
  const value = e.target.value.trim();
  if (value === "") {
    setEmailError(true);
  } else {
    setEmailError(false);
  }
  e.target.style.borderColor = emailError ? "#DC2626" : "#F5F5F5"; // reset border color after validation
};

  // const handleSubmit = () => {
  //   if (!formData.fullName || !formData.email || !formData.phone || !formData.message) {
  //     alert('Please fill in all required fields');
  //     return;
  //   }
  //   console.log('Form submitted:', formData);
  //   alert('Thank you for contacting us! We will get back to you within one business day.');
  //   setFormData({
  //     fullName: '',
  //     email: '',
  //     phone: '',
  //     company: '',
  //     message: ''
  //   });
  // };

  const handleSubmit = (e) => {
  e.preventDefault();

  // Validate required fields
  if (!formData.fullName || !formData.email || !formData.phone || !formData.message) {
    alert("Please fill all required fields");
    return;
  }

  const templateParams = {
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    company: formData.company || "Not provided",
    message: formData.message,
  };

  emailjs
    .send(
      "service_koqjwnp",
      "template_imwzjul",
      templateParams,
      "xW2L1T7wdw65yMAcF"
    )
    .then(
      (response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("Your enquiry has been submitted successfully!");

        // Clear form after submit
        setFormData({
          fullName: "",
          email: "",
          phone: "+61 ",
          company: "",
          message: "",
        });
      },
      (err) => {
        console.error("FAILED...", err);
        alert("Something went wrong. Please try again.");
      }
    );
};


  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      content: "+61 XXXX XXXX XXX",
      subtitle: "8 AM - 5 PM AEST",
      link: "tel:+442012345678",
      color: "#2B5FCC"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      content: "applications@simplyfunded.com.au",
      subtitle: "We respond within a few minutes.",
      link: "mailto:applications@simplyfunded.com.au",
      color: "#4D7FFF"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Office Address",
      content: "SimplyFunded Pty Ltd",
      subtitle: "232 Unley Road, Unley SA 5061, Australia",
      link: "https://maps.google.com/?q=London+United+Kingdom",
      color: "#3B9FDC"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Business Hours",
      content: "Monday – Friday",
      subtitle: "8 AM - 5 PM AEST",
      link: null,
      color: "#2E4FFF"
    }
  ];

  const trustFeatures = [
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Fast & Friendly Support",
      description: "Australian-based team ready to help with your funding needs",
      color: "#2B5FCC"
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Same-Day Approvals",
      description: "Quick decisions and 24-hour funding available",
      color: "#4D7FFF"
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Personalised Service",
      description: "Transparent, human-centred approach to business lending",
      color: "#3B9FDC"
    }
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(77, 127, 255, 0.15)' }}></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(59, 159, 220, 0.1)', animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-10">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <MessageSquare className="w-20 h-20 text-white mx-auto mb-4" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Get in Touch
            </h1>
            <p className="text-2xl font-semibold" style={{ color: '#3B9FDC' }}>
              We&apos;re Here to Help Your Business Grow
            </p>
            <p className="text-lg max-w-4xl mx-auto leading-relaxed" style={{ color: '#F8F8FF' }}>
              At SimplyFunded, we&apos;re more than just a lender, we&apos;re your business funding partner. Whether you have questions about your application, need help choosing the right loan, or just want to learn more about our services, our friendly team is ready to assist.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Contact <span style={{ color: '#2B5FCC' }}>Details</span>
            </h2>
            <p className="text-xl" style={{ color: '#1E1F47' }}>
              Multiple ways to reach us – choose what works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
                style={{ border: '1px solid #F5F5F5' }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto"
                  style={{ background: info.color }}
                >
                  {info.icon}
                </div>

                <h3 className="text-xl font-bold mb-3 text-center" style={{ color: '#0B0B14' }}>
                  {info.title}
                </h3>

                {info.link ? (
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="text-center block font-semibold mb-2 transition break-words whitespace-normal px-2"
                    style={{
                      color: '#0B0B14',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#2B5FCC')}
                    onMouseLeave={(e) => (e.target.style.color = '#0B0B14')}
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-center font-semibold mb-2" style={{ color: '#0B0B14' }}>
                    {info.content}
                  </p>
                )}

                <p className="text-sm text-center leading-relaxed" style={{ color: '#1E1F47' }}>
                  {info.subtitle}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="mb-8">
                <h3 className="text-4xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
                  Contact <span style={{ color: '#2B5FCC' }}>Form</span>
                </h3>
                <p style={{ color: '#1E1F47' }}>
                  Get in touch with our team — we&apos;ll respond as soon as possible.
                </p>
              </div>

              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl transition"
                      style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your first and last name"
                    />
                  </div>
                </div>

                {/* Email */}
               <div>
  <label
    className="block text-sm font-semibold mb-2"
    style={{ color: "#1E1F47" }}
  >
    Email Address *
  </label>
  <div className="relative">
    <Mail
      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
      style={{ color: "#1E1F47", opacity: 0.5 }}
    />
    <input    
      type="email"
      value={formData.email}
      onChange={(e) => handleChange("email", e.target.value)}
      onFocus={(e) => (e.target.style.borderColor = "#2B5FCC")}
      onBlur={(e) => {
        handleEmailBlur(e);
        // dynamically set border color on blur
        e.target.style.borderColor =
          e.target.value.trim() === "" ? "#DC2626" : "#F5F5F5"; // red if empty
      }}
      className={`w-full pl-12 pr-4 py-3 rounded-xl transition ${
        emailError ? "border-red-500" : ""
      }`}
      style={{
        border: "1px solid #F5F5F5",
        outline: "none",
      }}
      placeholder="your.email@example.com"
    />
  </div>
  {emailError && (
    <p className="text-red-500 text-sm mt-2 ml-1">
      Please enter your email address.
    </p>
  )}
</div>


                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                      style={{ color: '#1E1F47', opacity: 0.5 }}
                    />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        let value = e.target.value;

                        // Ensure prefix "+61 "
                        if (!value.startsWith("+61 ")) {
                          value = "+61 " + value.replace(/^\+61\s*/, "");
                        }

                        // Extract digits after +61
                        const digits = value.replace(/^\+61\s*/, "").replace(/\D/g, "");

                        // Limit to 10 digits max
                        const limitedDigits = digits.slice(0, 9);

                        // Update the final formatted value
                        handleChange("phone", `+61 ${limitedDigits}`);
                      }}
                      onFocus={(e) => {
                        if (!formData.phone.startsWith("+61")) {
                          handleChange("phone", "+61 ");
                        }
                        e.target.style.borderColor = "#2B5FCC";
                      }}
                      onBlur={(e) => (e.target.style.borderColor = "#F5F5F5")}
                      className="w-full pl-12 pr-4 py-3 rounded-xl transition"
                      style={{ border: "1px solid #F5F5F5", outline: "none" }}
                      placeholder="+61 XXX XXX XXX"
                    />

                  </div>
                </div>


                {/* Company Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                    Company Name
                  </label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl transition"
                      style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                      onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                      onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                      placeholder="Enter your business name"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                    Message *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl transition resize-none"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="Tell us a little about your enquiry or funding needs"
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="w-full text-white px-8 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}
                >
                  Submit Enquiry
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-8">
              {/* Talk to Specialist */}
              <div className="rounded-3xl p-8 shadow-2xl text-white" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
                <Calendar className="w-12 h-12 mb-4" />
                <h4 className="text-2xl font-bold mb-4">Talk to a Funding Specialist</h4>
                <p className="mb-6" style={{ color: '#F8F8FF' }}>
                  Want tailored advice for your business? Book a free consultation call with one of our funding experts — no obligations, no pressure.
                </p>
                <Link href="apply" className="bg-white text-white px-8 py-3 rounded-full font-bold transition shadow-lg hover:shadow-xl transform hover:scale-105" style={{ color: '#2B5FCC' }}>
                  Apply
                </Link>
              </div>

              {/* Existing Customers */}
             <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-[#4D7FFF]">
  <div className="flex flex-col sm:flex-row sm:items-start gap-4">

    {/* Icon Section */}
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0"
      style={{ background: "#4D7FFF" }}
    >
      <Mail className="w-6 h-6 text-white" />
    </div>

    {/* Text Section */}
    <div className="text-center sm:text-left">
      <h4 className="text-lg sm:text-xl font-bold mb-3" style={{ color: "#0B0B14" }}>
        Existing Customers
      </h4>

      {/* ORIGINAL PARAGRAPH (Added Back) */}
      <p
        className="text-sm sm:text-base mb-4 leading-relaxed"
        style={{ color: "#1E1F47" }}
      >
        If you already have a loan with us and need assistance, contact your dedicated
        account manager or email for priority support.
      </p>

      {/* Collections or Account Queries */}
      <div className="mb-4">
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#1E1F47" }}>
          <strong>Collections or Account Queries:</strong>
        </p>
        <a
          href="mailto:accounts@simplyfunded.com.au"
          className="font-semibold inline-flex items-center justify-center sm:justify-start gap-2"
          style={{ color: "#2B5FCC" }}
        >
          accounts@simplyfunded.com.au
          <Send className="w-4 h-4" />
        </a>
      </div>

      {/* Top Up Related Queries */}
      <div>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#1E1F47" }}>
          <strong>Top Up Related Queries:</strong>
        </p>
        <a
          href="mailto:applications@simplyfunded.com.au"
          className="font-semibold inline-flex items-center justify-center sm:justify-start gap-2"
          style={{ color: "#2B5FCC" }}
        >
          applications@simplyfunded.com.au
          <Send className="w-4 h-4" />
        </a>
      </div>

    </div>
  </div>
</div>



              {/* Quick Contact */}
              <div className="rounded-3xl p-8 shadow-2xl text-white" style={{ background: '#0B0B14' }}>
                <h4 className="text-2xl font-bold mb-6">Quick Contact</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Call Us</p>
                      <a href="tel:+442012345678" className="hover:underline">
                        +61 XXX XXX XXX
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Email Us</p>
                      <a href="mailto:applications@simplyfunded.com.au" className="hover:underline break-all">
                        applications@simplyfunded.com.au
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Working Hours</p>
                      <p>Monday – Friday</p>
                      <p>8 AM - 5 PM AEST</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Why Choose <span style={{ color: '#2B5FCC' }}>SimplyFunded?</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition" style={{ border: '1px solid #F5F5F5' }}>
                <div className="flex justify-center mb-4" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold mb-3" style={{ color: '#0B0B14' }}>{feature.title}</h4>
                <p style={{ color: '#1E1F47' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Visit Our <span style={{ color: '#2B5FCC' }}>Office</span>
            </h3>
            <p className="text-xl" style={{ color: '#1E1F47' }}>
              232 Unley Road, Unley SA 5061, Australia
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ height: '500px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d582.1234!2d138.5965!3d-34.9576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab0babe12345678%3A0x1234abcd5678ef90!2s232%20Unley%20Rd%2C%20Unley%20SA%205061%2C%20Australia!5e0!3m2!1sen!2sau!4v0000000000000"

              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="SimplyFunded Australian Office Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}