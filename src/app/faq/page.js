"use client";
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Search, Phone, DollarSign, CheckCircle, HelpCircle, FileText, Zap, Shield, TrendingUp } from 'lucide-react';
import emailjs from '@emailjs/browser';
export default function FAQPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    businessName: '',
    query: ''
  });


  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const templateParams = {
      fullName: formData.fullName,
      mobile: formData.mobile,
      email: formData.email,
      businessName: formData.businessName,
      query: formData.query,
    };

    const response = await emailjs.send(
      "service_koqjwnp",
      "template_imwzjul",
      templateParams,
      "xW2L1T7wdw65yMAcF"   // example: xW2L1T7wdw65yMAcF
    );

    console.log("Email sent:", response);
    alert("Your message has been sent successfully!");

    // Optional: reset form
    setFormData({
      fullName: "",
      mobile: "+61",
      email: "",
      businessName: "",
      query: "",
    });
  } catch (error) {
    console.error("EmailJS error:", error);
    alert("Failed to send message. Please try again.");
  }
};


  const faqs = [
    {
      category: "Business Eligibility",
      questions: [
        {
          q: "What types of businesses can apply for a loan?",
          a: "We provide funding to Australian SMEs, sole traders, and established companies seeking expansion. All credit profiles are considered."
        },
        {
          q: "What is the minimum eligibility to apply?",
          a: "Limited Company: Minimum 6 months trading\nSole Trader: Minimum 12 months trading\nMinimum monthly revenue: $5,000"
        },
         {
          q: "Can you lend to New Zealand businesses?",
          a: "Can you lend to New Zealand businesses? No, not at this time. We are currently focusing our efforts on supporting Australian businesses, and lending is only available within Australia."
        }
      ]
    },
    {
      category: "Loan Details",
      questions: [
        {
          q: "How much can I borrow?",
          a: "Loans range from $5,000 to $200,000 with flexible repayment terms tailored to your business needs."
        },
        {
          q: "Can I repay my loan early?",
          a: "Yes. Early repayments are allowed with no penalties, giving you full control over your cash flow."
        },
        {
          q: "Do you require security or collateral?",
          a: "Our loans are unsecured, so you generally don't need to provide personal or business assets."
        },
        {
          q: "Are there any hidden fees?",
          a: "No. All fees are disclosed upfront — 100% transparent."
        }
      ]
    },
    {
      category: "Application Process",
      questions: [
        {
          q: "How do I apply?",
          a: "Complete our online application in under a minute. Provide your business details and six months of bank statements."
        },
        {
          q: "What happens after I apply?",
          a: "1. Submit application online\n2. Team reviews your business and contacts you for verification\n3. Quick underwriting assessment\n4. Approved funds deposited in your account (often same day)"
        },
        {
          q: "How quickly can I receive funding?",
          a: "Most approved applications receive funds within 24 hours."
        }
      ]
    },
    {
      category: "Loan Use & Flexibility",
      questions: [
        {
          q: "What can the loan be used for?",
          a: "Loans can be used for cash flow, rent, salaries, stock, refurbishment, marketing, expansion, new contracts, unexpected bills, and more."
        },
        {
          q: "Can I apply if my credit history isn't perfect?",
          a: "Yes. Each application is assessed individually — past credit issues won't automatically disqualify you."
        },
        {
          q: "How is my application assessed?",
          a: "We use a human-centred approach, evaluating trading history, monthly revenue, and business potential, not just credit scores."
        }
      ]
    },
    {
      category: "Support & Contact",
      questions: [
        {
          q: "Who can I contact for support?",
          a: "You'll have a dedicated account manager to answer questions, assist with your application, and guide you through the funding process."
        }
      ]
    }
  ];

  const process = [
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Quick Application",
      description: "Apply online in less than a minute. Just enter your business name, contact details, and funding requirements.",
      color: "#2B5FCC",
      number: "01"
    },
    {
      icon: <Phone className="w-12 h-12" />,
      title: "Funding Support Call",
      description: "Our team will contact you to confirm your needs and guide you through the application process.",
      color: "#4D7FFF",
      number: "02"
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "Fast Underwriting",
      description: "We review your application quickly to determine the loan amount that best supports your growth.",
      color: "#3B9FDC",
      number: "03"
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Funds Delivered",
      description: "Receive business funding directly in your bank account — often within 24 hours.",
      color: "#2E4FFF",
      number: "04"
    }
  ];

  const requirements = [
    {
      text: "Limited Company: 6 months trading / Sole Trader: 12 months trading",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      text: "25% Minimum Ownership",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      text: "4,000 per month minimum revenue",
      icon: <CheckCircle className="w-6 h-6" />
    }
  ];

  const toggleFAQ = (category, index) => {
    const key = `${category}-${index}`;
    setOpenFAQ(openFAQ === key ? null : key);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // const handleSubmit = () => {
  //   if (!formData.fullName || !formData.mobile || !formData.email || !formData.businessName || !formData.query) {
  //     alert('Please fill in all fields');
  //     return;
  //   }
  //   console.log('Form submitted:', formData);
  //   alert('Thank you for your inquiry! Our team will contact you shortly.');
  //   setFormData({
  //     fullName: '',
  //     mobile: '',
  //     email: '',
  //     businessName: '',
  //     query: ''
  //   });
  // };

  let faqCounter = 0;

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(77, 127, 255, 0.15)' }}></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(59, 159, 220, 0.1)', animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-10">
          <div className="inline-block mb-6">
            <HelpCircle className="w-20 h-20 text-white mx-auto mb-4" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-2xl font-semibold mb-4" style={{ color: '#3B9FDC' }}>
            Business Loan FAQs – Your Comprehensive Guide
          </p>
          <p className="text-lg max-w-4xl mx-auto leading-relaxed" style={{ color: '#F8F8FF' }}>
            Understanding Business Loans: Rates, Repayments, and Selecting the Right Option for Your Needs
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12">
              <h2 className="text-3xl font-extrabold mb-6" style={{ color: '#0B0B14' }}>
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.questions.map((faq, index) => {
                  faqCounter++;
                  const currentCounter = faqCounter;
                  const key = `${sectionIndex}-${index}`;
                  return (
                    <div
                      key={index}
                      className="bg-white border-2 rounded-2xl overflow-hidden transition-all shadow-md hover:shadow-xl"
                      style={{
                        borderColor: openFAQ === key ? '#2B5FCC' : '#F5F5F5'
                      }}
                    >
                      <button
                        onClick={() => toggleFAQ(sectionIndex, index)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left transition"
                        style={{
                          background: openFAQ === key ? '#F8F8FF' : 'white'
                        }}
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
                            Q{currentCounter}
                          </div>
                          <h3 className="text-lg font-bold" style={{ color: '#0B0B14' }}>
                            {faq.q}
                          </h3>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          {openFAQ === key ? (
                            <ChevronUp className="w-6 h-6" style={{ color: '#2B5FCC' }} />
                          ) : (
                            <ChevronDown className="w-6 h-6" style={{ color: '#1E1F47', opacity: 0.5 }} />
                          )}
                        </div>
                      </button>

                      {openFAQ === key && (
                        <div className="px-6 pb-6 pt-2 animate-fadeIn">
                          <div className="pl-14">
                            <p className="leading-relaxed whitespace-pre-line" style={{ color: '#1E1F47' }}>
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Our <span style={{ color: '#2B5FCC' }}>Process</span>
            </h2>
            <p className="text-xl" style={{ color: '#1E1F47' }}>
              Getting your business funded is simple and transparent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 relative"
              >
                <div className="absolute top-4 left-4 text-5xl font-extrabold" style={{ color: '#545353ff' }}>
                  {step.number}
                </div>

                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto relative z-10" style={{ background: step.color }}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-center" style={{ color: '#0B0B14' }}>
                  {step.title}
                </h3>
                <p
                  className="text-sm text-justify"
                  style={{ color: '#1E1F47' }}
                >
                  {step.description}
                </p>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#2B5FCC' }}>
                <Clock className="w-8 h-8 text-white" />
              </div>
              <p className="text-4xl font-extrabold mb-2" style={{ color: '#0B0B14' }}>24 Hours</p>
              <p className="font-semibold" style={{ color: '#1E1F47' }}>Fast Funding</p>
            </div>

            <div className="text-center p-8 rounded-2xl" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#4D7FFF' }}>
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <p className="text-4xl font-extrabold mb-2" style={{ color: '#0B0B14' }}>$5k-$200k</p>
              <p className="font-semibold" style={{ color: '#1E1F47' }}>Loan Range</p>
            </div>

            <div className="text-center p-8 rounded-2xl" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#3B9FDC' }}>
                <Shield className="w-8 h-8 text-white" />
              </div>
              <p className="text-4xl font-extrabold mb-2" style={{ color: '#0B0B14' }}>100%</p>
              <p className="font-semibold" style={{ color: '#1E1F47' }}>Transparent</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20" style={{ background: '#0B0B14' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold text-white mb-6">
              Contact Us
            </h2>
            <p className="text-xl" style={{ color: '#F8F8FF', opacity: 0.9 }}>
              Our team is here to help. Get in touch with us today and we&apos;ll guide you through the process.
            </p>
          </div>

          <div className="rounded-3xl p-8 border" style={{ background: 'rgba(43, 95, 204, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(77, 127, 255, 0.2)' }}>
            <div className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-white font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 transition"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3B9FDC'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="mobile" className="block text-white font-semibold mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={(e) => {
                    let value = e.target.value;

                    // Ensure it always starts with +61
                    if (!value.startsWith("+61")) {
                      value = "+61";
                    }

                    // Allow only digits after +61 and limit to 9 digits
                    const digits = value.replace("+61", "").replace(/\D/g, "").slice(0, 9);
                    value = "+61" + digits;

                    handleInputChange({
                      target: { name: "mobile", value },
                    });
                  }}
                  onFocus={(e) => {
                    if (!formData.mobile.startsWith("+61")) {
                      handleInputChange({
                        target: { name: "mobile", value: "+61" },
                      });
                    }
                    e.target.style.borderColor = "#3B9FDC";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                  }}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 transition"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    outline: "none",
                  }}
                  placeholder="+61 XXX XXX XXX"
                />

              </div>


              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 transition"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#3B9FDC")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.2)")}
                  placeholder="Enter your email address"
                />

              </div>

              <div>
                <label htmlFor="businessName" className="block text-white font-semibold mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 transition"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3B9FDC'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                  placeholder="Enter your business name"
                />
              </div>

              <div>
                <label htmlFor="query" className="block text-white font-semibold mb-2">
                  Query
                </label>
                <textarea
                  id="query"
                  name="query"
                  value={formData.query}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 resize-none transition"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3B9FDC'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                  placeholder="How can we help you?"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full text-white px-8 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}