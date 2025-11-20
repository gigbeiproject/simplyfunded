"use client";
import React, { useState } from 'react';
import { Shield, Lock, Eye, FileText, Users, Mail, Phone, MapPin, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  const quickLinks = [
    { title: "Information We Collect", icon: <FileText className="w-5 h-5" />, link: "#collect" },
    { title: "How We Use Your Data", icon: <Eye className="w-5 h-5" />, link: "#use" },
    { title: "Data Security", icon: <Lock className="w-5 h-5" />, link: "#security" },
    { title: "Your Rights", icon: <Shield className="w-5 h-5" />, link: "#rights" },
    { title: "Contact Us", icon: <Mail className="w-5 h-5" />, link: "#contact" }
  ];

  const policyHighlights = [
    {
      icon: <Shield className="w-8 h-8 text-cyan-500" />,
      title: "Your Privacy Matters",
      description: "We're committed to protecting your personal information with industry-leading security measures"
    },
    {
      icon: <Lock className="w-8 h-8 text-cyan-500" />,
      title: "Secure & Encrypted",
      description: "All data is encrypted and stored securely in compliance with Australian privacy laws"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-cyan-500" />,
      title: "Transparent Practices",
      description: "We're upfront about what data we collect and how we use it to serve you better"
    }
  ];

  const policySections = [
    {
      title: "1. Information We Collect",
      id: "collect",
      content: [
        {
          subtitle: "Personal Information",
          text: "When you apply for funding or use our services, we collect personal information including your name, email address, phone number, business name, ABN/ACN, and financial information necessary to assess your loan application."
        },
        {
          subtitle: "Business Information",
          text: "We collect details about your business operations, including revenue, bank statements, financial statements, and business structure to evaluate your funding eligibility."
        },
        {
          subtitle: "Technical Information",
          text: "We automatically collect certain information when you visit our website, including IP address, browser type, device information, and usage data through cookies and similar technologies."
        }
      ]
    },
    {
      title: "2. How We Use Your Information",
      id: "use",
      content: [
        {
          subtitle: "Loan Processing",
          text: "We use your personal and business information to process loan applications, assess creditworthiness, verify identity, and make funding decisions."
        },
        {
          subtitle: "Service Improvement",
          text: "Your data helps us improve our services, customize your experience, and develop new products that better meet your business needs."
        },
        {
          subtitle: "Communication",
          text: "We use your contact information to send you important updates about your loan, respond to inquiries, and provide customer support."
        },
        {
          subtitle: "Legal Compliance",
          text: "We process your information to comply with legal obligations, prevent fraud, and maintain the security of our platform."
        }
      ]
    },
    {
      title: "3. Information Sharing & Disclosure",
      id: "sharing",
      content: [
        {
          subtitle: "Third-Party Service Providers",
          text: "We may share your information with trusted service providers who assist us in operating our business, including payment processors, credit bureaus, and technology service providers. These parties are contractually obligated to protect your information."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose your information when required by law, court order, or government regulation, or to protect our rights, property, or safety."
        },
        {
          subtitle: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity, subject to the same privacy protections."
        }
      ]
    },
    {
      title: "4. Data Security",
      id: "security",
      content: [
        {
          subtitle: "Security Measures",
          text: "We implement industry-standard security measures including SSL encryption, secure servers, firewalls, and access controls to protect your personal information from unauthorized access, disclosure, or destruction."
        },
        {
          subtitle: "Employee Access",
          text: "Access to personal information is restricted to authorized employees who require it to perform their job duties. All employees are trained on privacy and security practices."
        },
        {
          subtitle: "Data Retention",
          text: "We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Financial records are typically retained for 7 years as required by Australian law."
        }
      ]
    },
    {
      title: "5. Your Privacy Rights",
      id: "rights",
      content: [
        {
          subtitle: "Access & Correction",
          text: "You have the right to access your personal information and request corrections if it's inaccurate or incomplete. Contact us to review or update your information."
        },
        {
          subtitle: "Data Portability",
          text: "You can request a copy of your personal information in a structured, commonly used format that can be transferred to another service provider."
        },
        {
          subtitle: "Opt-Out Rights",
          text: "You can opt out of marketing communications at any time by clicking the unsubscribe link in our emails or contacting us directly."
        },
        {
          subtitle: "Deletion Requests",
          text: "You may request deletion of your personal information, subject to legal and contractual obligations. Some information may be retained as required by law."
        }
      ]
    },
    {
      title: "6. Cookies & Tracking Technologies",
      id: "cookies",
      content: [
        {
          subtitle: "What Are Cookies",
          text: "Cookies are small text files stored on your device that help us improve your browsing experience, remember your preferences, and analyze website traffic."
        },
        {
          subtitle: "Types of Cookies We Use",
          text: "We use essential cookies (required for site functionality), analytics cookies (to understand usage patterns), and marketing cookies (to deliver relevant content). You can manage cookie preferences in your browser settings."
        }
      ]
    },
    {
      title: "7. Third-Party Links",
      id: "links",
      content: [
        {
          subtitle: "External Websites",
          text: "Our website may contain links to third-party websites. We're not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information."
        }
      ]
    },
    {
      title: "8. Children's Privacy",
      id: "children",
      content: [
        {
          subtitle: "Age Restrictions",
          text: "Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If we become aware that we've collected information from a child, we will delete it promptly."
        }
      ]
    },
    {
      title: "9. Changes to This Policy",
      id: "changes",
      content: [
        {
          subtitle: "Policy Updates",
          text: "We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We'll notify you of significant changes by email or through a prominent notice on our website. The 'Last Updated' date at the top indicates when the policy was last revised."
        }
      ]
    },
    {
      title: "10. Australian Privacy Principles",
      id: "australian",
      content: [
        {
          subtitle: "Compliance",
          text: "SimplyFunded Australian complies with the Australian Privacy Principles (APPs) contained in the Privacy Act 1988. This includes principles related to collection, use, disclosure, data quality, security, and access to personal information."
        },
        {
          subtitle: "Credit Reporting",
          text: "We handle credit information in accordance with Part IIIA of the Privacy Act and the Privacy (Credit Reporting) Code. This includes how we collect, use, and disclose credit information with credit reporting bodies."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <Shield className="w-20 h-20 text-white mx-auto mb-4" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
              Privacy Policy
            </h1>
            <p className="text-2xl text-cyan-100 font-semibold">
              Your Privacy is Our Priority
            </p>
            <p className="text-lg text-white/90 max-w-4xl mx-auto leading-relaxed">
              At SimplyFunded Australian, we&apos;re committed to protecting your personal information and maintaining your trust. This privacy policy explains how we collect, use, protect, and share your information when you use our services.
            </p>
            <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Last Updated: October 29, 2025</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-12 bg-white sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {quickLinks.map((link, index) => (
              <a
                key={index}
                href={link.link}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-50 to-white rounded-full border-2 border-cyan-200 hover:border-cyan-400 transition transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                {link.icon}
                <span className="font-semibold text-gray-700">{link.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Highlights */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              Our <span className="text-cyan-600">Commitment</span>
            </h2>
            <p className="text-xl text-gray-600">
              What you can expect from us when it comes to your privacy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {policyHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex justify-center mb-6">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {policySections.map((section, index) => (
              <div
                key={index}
                id={section.id}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full px-8 py-6 flex items-center justify-between hover:bg-cyan-50 transition"
                >
                  <h3 className="text-2xl font-bold text-gray-900 text-left">
                    {section.title}
                  </h3>
                  {expandedSection === index ? (
                    <ChevronUp className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                  )}
                </button>

                {expandedSection === index && (
                  <div className="px-8 pb-8 space-y-6">
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex} className="space-y-2">
                        <h4 className="text-lg font-bold text-cyan-600">
                          {item.subtitle}
                        </h4>
                        <p className="text-gray-700 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-12 shadow-2xl text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4">
                Questions About Your Privacy?
              </h2>
              <p className="text-xl text-white/90">
                We&apos;re here to help. Contact our privacy team for any concerns or inquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <Mail className="w-10 h-10 mx-auto mb-4" />
                <h4 className="font-bold mb-2">Email Us</h4>
                <a href="mailto:privacy@simplyfunded.com.au" className="hover:underline">
                  privacy@simplyfunded.com.au
                </a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <Phone className="w-10 h-10 mx-auto mb-4" />
                <h4 className="font-bold mb-2">Call Us</h4>
                <a href="tel:1300000000" className="hover:underline">
                  1300 000 000
                </a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <MapPin className="w-10 h-10 mx-auto mb-4" />
                <h4 className="font-bold mb-2">Visit Us</h4>
                <p className="text-sm">
                  232 Unley Road<br />
                  Unley SA 5061, Australian
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-white/80 mb-6">
                If you believe your privacy rights have been violated, you can also lodge a complaint with the Office of the Australian Information Commissioner (OAIC).
              </p>
              <a
                href="https://www.oaic.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-cyan-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Visit OAIC Website
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <FileText className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Morley Capital Australian Pty Ltd
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Trading as SimplyFunded Australian. This privacy policy is issued by Morley Capital Australian Pty Ltd (ABN: XX XXX XXX XXX) and applies to all services offered under the SimplyFunded brand. We&apos;re committed to handling your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}