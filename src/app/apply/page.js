"use client";
import React, { useRef, useState } from 'react';
import { Zap, Clock, DollarSign, Shield, CheckCircle, User, Mail, Phone, Building, FileText, Upload, MessageSquare, TrendingUp, Award } from 'lucide-react';
import emailjs from '@emailjs/browser';
export default function ApplyNowPage() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    companyName: '',
    abn: '',
    tradingDuration: '',
    residentialStatus: '',
    monthlyRevenue: '',
    fundingAmount: '',
    loanPurpose: '',
    message: ''
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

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
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      templateParams,
      "YOUR_PUBLIC_KEY"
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


  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      setUploadedFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      setUploadedFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   if (!formData.fullName || !formData.email || !formData.mobile || !formData.companyName ||
  //     !formData.tradingDuration || !formData.residentialStatus || !formData.monthlyRevenue ||
  //     !formData.fundingAmount || !formData.loanPurpose) {
  //     alert('Please fill in all required fields');
  //     return;
  //   }
  //   if (!uploadedFile) {
  //     alert('Please upload your bank statements');
  //     return;
  //   }

  //   setIsSubmitting(true);

  //   // Replace these with your actual EmailJS credentials
  //   const SERVICE_ID = 'service_koqjwnp';
  //   const TEMPLATE_ID = 'template_imwzjul';
  //   const PUBLIC_KEY = 'xW2L1T7wdw65yMAcF';

  //   emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
  //     .then(
  //       (result) => {
  //         console.log('Email sent successfully:', result.text);
  //         alert('Your application has been submitted successfully! Our team will review it and contact you within hours.');
          
  //         // Reset form
  //         setFormData({
  //           fullName: '',
  //           email: '',
  //           mobile: '',
  //           companyName: '',
  //           abn: '',
  //           tradingDuration: '',
  //           residentialStatus: '',
  //           monthlyRevenue: '',
  //           fundingAmount: '',
  //           loanPurpose: '',
  //           message: ''
  //         });
  //         setUploadedFile(null);
  //         setIsSubmitting(false);
  //       },
  //       (error) => {
  //         console.error('Email send failed:', error.text);
  //         alert('There was an error submitting your application. Please try again or contact us directly.');
  //         setIsSubmitting(false);
  //       }
  //     );
  // };

  const eligibilityCriteria = [
    { text: "Limited Company: Minimum 6 months trading", icon: <CheckCircle className="w-5 h-5" /> },
    { text: "Sole Trader: Minimum 12 months trading", icon: <CheckCircle className="w-5 h-5" /> },
    { text: "Monthly Revenue: At least $5,000", icon: <CheckCircle className="w-5 h-5" /> }
  ];

  const processSteps = [
    {
      number: "1",
      title: "Submit Your Application",
      description: "Takes less than a minute.",
      color: "#2B5FCC"
    },
    {
      number: "2",
      title: "Quick Review",
      description: "Our team assesses your business and contacts you if we need more details.",
      color: "#4D7FFF"
    },
    {
      number: "3",
      title: "Fast Approval",
      description: "Get an approval decision within hours.",
      color: "#3B9FDC"
    },
    {
      number: "4",
      title: "Funding Released",
      description: "Receive funds directly into your business account within 24 hours.",
      color: "#2E4FFF"
    }
  ];

  const benefits = [
    { text: "Same-day approval and funding within 24 hours", icon: <Clock className="w-6 h-6" /> },
    { text: "No hidden fees or complicated paperwork", icon: <Shield className="w-6 h-6" /> },
    { text: "Customized repayment plans designed around your business needs", icon: <TrendingUp className="w-6 h-6" /> },
    { text: "Dedicated funding specialists to support your business every step of the way", icon: <Award className="w-6 h-6" /> }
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
              <Zap className="w-20 h-20 text-white mx-auto mb-4" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Apply Now
            </h1>
            <p className="text-2xl font-semibold" style={{ color: '#3B9FDC' }}>
              Fast, Flexible Business Loans. Funding in as Little as 24 Hours
            </p>
            <p className="text-lg max-w-4xl mx-auto leading-relaxed" style={{ color: '#F8F8FF' }}>
              Get the business funding you need, when you need it. At SimplyFunded, we make it easy for Australian SMEs, start-ups, and sole traders to access fast, hassle-free funding, without lengthy paperwork or hidden fees.
            </p>
            <div className="flex justify-center mt-6">

            </div>
           <div
  className="rounded-2xl p-6 border transition"
  style={{
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderColor: 'rgba(255, 255, 255, 0.2)'
  }}
>
  <div className="flex items-start gap- justify-center">
    <p className="text-xl text-white font-bold text-center">
      Apply in under a minute and receive a decision within hours.
    </p>
  </div>
</div>



          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="#F8F8FF" />
          </svg>
        </div>
      </section>

      {/* Eligibility Check Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Quick <span style={{ color: '#2B5FCC' }}>Eligibility Check</span>
            </h2>
            <p className="text-xl" style={{ color: '#1E1F47' }}>
              Before you start, make sure your business meets our basic criteria:
            </p>
          </div>

          <div className="rounded-3xl p-8 border-2" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)', borderColor: '#4D7FFF' }}>
            <div className="space-y-4">
              {eligibilityCriteria.map((criteria, index) => (
                <div key={index} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <div style={{ color: '#2B5FCC' }}>
                    {criteria.icon}
                  </div>
                  <p className="text-lg font-semibold" style={{ color: '#0B0B14' }}>
                    {criteria.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-lg font-bold" style={{ color: '#0B0B14' }}>
                If you meet these requirements, you&apos;re ready to apply!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
     <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12" style={{ border: '1px solid #F5F5F5' }}>
            <div className="text-center mb-12">
              <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
                Application <span style={{ color: '#2B5FCC' }}>Form</span>
              </h2>
              <p className="text-xl" style={{ color: '#1E1F47' }}>
                Business Funding Application
              </p>
              <p className="text-lg" style={{ color: '#1E1F47' }}>
                Complete the form below — it only takes a minute.
              </p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="Enter your first and last name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Mobile Phone */}
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: '#1E1F47' }}
                >
                  Mobile Phone *
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                    style={{ color: '#1E1F47', opacity: 0.5 }}
                  />

                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={(e) => {
                      let val = e.target.value;

                      // Always keep +61 prefix
                      if (!val.startsWith("+61 ")) {
                        val = "+61 " + val.replace(/^\+?61\s?/, "");
                      }

                      // Extract only digits after +61
                      let digits = val.replace(/^\+61\s*/, "").replace(/\D/g, "");

                      // Limit to 9 digits
                      digits = digits.slice(0, 9);

                      // Update with formatted value
                      handleChange("mobile", `+61 ${digits}`);
                    }}
                    onFocus={(e) => {
                      if (!e.target.value.startsWith("+61 ")) {
                        handleChange("mobile", "+61 ");
                      }
                      e.target.style.borderColor = "#2B5FCC";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#F5F5F5";

                      // Optional: check validity on blur
                      const digits = formData.mobile.replace(/^\+61\s*/, "").replace(/\D/g, "");
                      if (digits.length !== 9) {
                        alert("Please enter a valid 9-digit mobile number.");
                      }
                    }}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] bg-white text-[#0B0B14] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: "1px solid #F5F5F5", outline: "none" }}
                    placeholder="XXX XXX XXX"
                  />


                </div>
              </div>



              {/* Company Name */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Company Name *
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="Enter your business name"
                  />
                </div>
              </div>

              {/* Australian Business Number */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Australian Business Number
                </label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <input
                    type="text"
                    name="abn"
                    value={formData.abn}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length > 11) return;
                      handleChange('abn', val);
                    }}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => (e.target.style.borderColor = '#2B5FCC')}
                    onBlur={(e) => (e.target.style.borderColor = '#F5F5F5')}
                    placeholder="11 digit ABN"
                  />
                </div>
              </div>

              {/* Trading Duration */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Trading Duration *
                </label>
                <select
                  name="tradingDuration"
                  value={formData.tradingDuration}
                  onChange={(e) => handleChange('tradingDuration', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl transition placeholder-[#9CA3AF]"
                  style={{ border: '1px solid #F5F5F5', outline: 'none', color: '#0B0B14' }}
                  onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                  onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                >
                  <option value="">Select trading duration</option>
                  <option value="less-6">Less than 6 months</option>
                  <option value="6-12">6–12 months</option>
                  <option value="over-12">Over 12 months</option>
                </select>
              </div>

              {/* Residential Status */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                 Residential Status *
                </label>
                <select
                  name="residentialStatus"
                  value={formData.residentialStatus}
                  onChange={(e) => handleChange('residentialStatus', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl transition placeholder-[#9CA3AF]"
                  style={{ border: '1px solid #F5F5F5', outline: 'none', color: '#0B0B14' }}
                  onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                  onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                >
                  <option value="">Select Residential Status</option>
                  <option value="home-owner">Home Owner</option>
                  <option value="private-tenant">Private Tenant</option>
                  <option value="living-with-parents">Living With Parents</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Monthly Revenue */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Monthly Revenue (Approx.) *
                </label>
                <select
                  name="monthlyRevenue"
                  value={formData.monthlyRevenue}
                  onChange={(e) => handleChange('monthlyRevenue', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl transition placeholder-[#9CA3AF]"
                  style={{ border: '1px solid #F5F5F5', outline: 'none', color: '#0B0B14' }}
                  onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                  onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                >
                  <option value="">Select monthly revenue</option>
                  <option value="5k-10k">$5,000–$10,000</option>
                  <option value="10k-50k">$10,000–$50,000</option>
                  <option value="50k+">$50,000+</option>
                </select>
              </div>

              {/* Funding Amount */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Funding Amount Requested *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <input
                    type="number"
                    name="fundingAmount"
                    value={formData.fundingAmount}
                    onChange={(e) => handleChange('fundingAmount', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="Enter between $5,000 and $200,000"
                    min="5000"
                    max="500000"
                  />
                </div>
              </div>


              {/* Purpose of Loan */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Purpose of Loan *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5" style={{ color: '#1E1F47', opacity: 0.5 }} />
                  <textarea
                    name="loanPurpose"
                    value={formData.loanPurpose}
                    onChange={(e) => handleChange('loanPurpose', e.target.value)}
                    rows={3}
                    className="w-full pl-12 pr-4 py-3 rounded-xl transition resize-none placeholder-[#9CA3AF]"
                    style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                    onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                    onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                    placeholder="e.g., Cash flow, stock purchase, expansion, equipment, marketing"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Upload Six Months of Bank Statements *
                </label>
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className="border-2 border-dashed rounded-xl p-8 text-center transition"
                  style={{
                    borderColor: isDragging ? '#2B5FCC' : uploadedFile ? '#2B5FCC' : '#F5F5F5',
                    background: isDragging ? '#F8F8FF' : uploadedFile ? '#F8F8FF' : '#F5F5F5'
                  }}
                >
                  <input
                    type="file"
                    name="bankStatements"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx"
                    className="hidden placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4" style={{ color: uploadedFile ? '#2B5FCC' : '#1E1F47', opacity: uploadedFile ? 1 : 0.5 }} />
                    {uploadedFile ? (
                      <div>
                        <p className="font-semibold mb-1" style={{ color: '#2B5FCC' }}>File uploaded successfully!</p>
                        <p className="text-sm" style={{ color: '#1E1F47' }}>{uploadedFile.name}</p>
                        <p className="text-xs mt-2" style={{ color: '#1E1F47', opacity: 0.6 }}>Click to upload a different file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-semibold mb-1" style={{ color: '#1E1F47' }}>Click to upload or drag and drop</p>
                        <p className="text-sm" style={{ color: '#1E1F47', opacity: 0.6 }}>PDF, DOC, DOCX (Max 10MB)</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#1E1F47' }}>
                  Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl transition resize-none placeholder-[#9CA3AF] dark:bg-[#1E1F47] dark:text-white"
                  style={{ border: '1px solid #F5F5F5', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = '#2B5FCC'}
                  onBlur={(e) => e.target.style.borderColor = '#F5F5F5'}
                  placeholder="Add any additional details or questions"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-white px-8 py-5 rounded-full text-xl font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                <Zap className="w-6 h-6" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* What Happens Next Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              What Happens <span style={{ color: '#2B5FCC' }}>Next</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 relative"
                style={{ border: '1px solid #F5F5F5' }}
              >
                {/* <div className="absolute top-4 right-4 text-6xl font-extrabold" style={{ color: '#706e6eff' }}>
                  {step.number}
                </div> */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 relative z-10" style={{ background: step.color }}>
                  <span className="text-2xl font-extrabold">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#0B0B14' }}>
                  {step.title}
                </h3>
                <p className="leading-relaxed" style={{ color: '#1E1F47' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Apply Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold text-white mb-6">
              Why Apply with SimplyFunded
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl p-6 border transition"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0" style={{ color: '#3B9FDC' }}>
                    {benefit.icon}
                  </div>
                  <p className="text-lg font-semibold text-white">
                    {benefit.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      {/* <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl border-2" style={{ borderColor: '#F5F5F5' }}>
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 flex-shrink-0 mt-1" style={{ color: '#2B5FCC' }} />
              <div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#0B0B14' }}>
                  Privacy & Consent
                </h3>
                <p className="leading-relaxed mb-4" style={{ color: '#1E1F47' }}>
                  By submitting this form, you agree to allow SimplyFunded to store and process your personal data for the purpose of assessing your funding application. We&apos;re committed to protecting your privacy — your data will never be shared without your consent.
                </p>
                <a href="#" className="font-semibold underline" style={{ color: '#2B5FCC' }}>
                  Read our Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20" style={{ background: '#0B0B14' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8" style={{ color: '#F8F8FF', opacity: 0.9 }}>
            Apply now and get the funding your business deserves fast, flexible  and hassle-free.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white px-12 py-5 rounded-full text-xl font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}
          >
            Apply Now
            <Zap className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
}