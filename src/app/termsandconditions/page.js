"use client";
import React, { useState } from 'react';
import { FileText, Scale, AlertTriangle, CheckCircle, DollarSign, Clock, Shield, Users, Book, ChevronDown, ChevronUp, Download, Mail, Phone } from 'lucide-react';

export default function TermsConditionsPage() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  const quickLinks = [
    { title: "Loan Agreement", icon: <FileText className="w-5 h-5" />, link: "#agreement" },
    { title: "Fees & Charges", icon: <DollarSign className="w-5 h-5" />, link: "#fees" },
    { title: "Repayment Terms", icon: <Clock className="w-5 h-5" />, link: "#repayment" },
    { title: "Your Obligations", icon: <Users className="w-5 h-5" />, link: "#obligations" },
    { title: "Legal Information", icon: <Scale className="w-5 h-5" />, link: "#legal" }
  ];

  const keyHighlights = [
    {
      icon: <Scale className="w-8 h-8 text-cyan-500" />,
      title: "Fair & Transparent",
      description: "Clear terms with no hidden fees or surprise charges in your loan agreement"
    },
    {
      icon: <Shield className="w-8 h-8 text-cyan-500" />,
      title: "Legally Compliant",
      description: "All terms comply with Australian consumer credit laws and regulations"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-cyan-500" />,
      title: "Responsible Lending",
      description: "We assess affordability to ensure loans are suitable for your business"
    }
  ];

  const termsSections = [
    {
      title: "1. Acceptance of Terms",
      id: "acceptance",
      content: [
        {
          subtitle: "Agreement to Terms",
          text: "By accessing or using SimplyFunded Australia's services, applying for a loan, or entering into a loan agreement with us, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services."
        },
        {
          subtitle: "Capacity to Contract",
          text: "You confirm that you are at least 18 years of age, have the legal capacity to enter into binding contracts, and are authorized to represent your business if applying for a business loan."
        },
        {
          subtitle: "Reading and Understanding",
          text: "You acknowledge that you have read, understood, and agree to these Terms and Conditions, along with our Privacy Policy and any specific loan agreement documentation provided to you."
        }
      ]
    },
    {
      title: "2. Loan Agreement Terms",
      id: "agreement",
      content: [
        {
          subtitle: "Loan Approval",
          text: "All loan applications are subject to our credit assessment and approval process. Approval is at our sole discretion and we reserve the right to decline any application without providing reasons. Approval does not guarantee funding until all conditions are met."
        },
        {
          subtitle: "Loan Contract",
          text: "Once approved, you will receive a formal loan contract detailing the specific terms including loan amount, interest rate, fees, repayment schedule, and other conditions. The loan contract takes precedence over these general terms for specific loan details."
        },
        {
          subtitle: "Binding Agreement",
          text: "By signing the loan contract and accepting the funds, you enter into a legally binding agreement to repay the loan according to the agreed terms and conditions."
        },
        {
          subtitle: "Loan Purpose",
          text: "Loans must be used for legitimate business purposes as stated in your application. Misrepresentation of loan purpose may result in immediate repayment demands and potential legal action."
        }
      ]
    },
    {
      title: "3. Interest Rates & Fees",
      id: "fees",
      content: [
        {
          subtitle: "Interest Rates",
          text: "Interest rates are calculated based on your credit profile, business financials, loan amount, and loan term. Rates will be clearly disclosed in your loan contract before you accept the loan. We offer both fixed and variable rate products."
        },
        {
          subtitle: "Application Fees",
          text: "Application fees, if applicable, will be disclosed upfront and are non-refundable regardless of loan approval outcome. These fees cover the cost of processing and assessing your application."
        },
        {
          subtitle: "Establishment Fees",
          text: "An establishment fee may be charged when your loan is approved and funded. This fee covers administrative costs and will be clearly stated in your loan contract."
        },
        {
          subtitle: "Ongoing Fees",
          text: "Monthly account keeping fees or service fees may apply. All ongoing fees will be detailed in your loan documentation and charged as specified in your agreement."
        },
        {
          subtitle: "Late Payment Fees",
          text: "Late payment fees will be charged if you fail to make repayments on time. The amount will be specified in your loan contract and complies with regulatory limits."
        },
        {
          subtitle: "Early Repayment",
          text: "You may repay your loan early. Early repayment fees may apply depending on your loan type and will be disclosed in your contract. Some products allow fee-free early repayment."
        }
      ]
    },
    {
      title: "4. Repayment Terms",
      id: "repayment",
      content: [
        {
          subtitle: "Payment Schedule",
          text: "Repayments are due according to the schedule in your loan contract, typically weekly, fortnightly, or monthly. The frequency, amount, and due dates will be clearly specified."
        },
        {
          subtitle: "Payment Methods",
          text: "Repayments are typically collected via direct debit from your nominated bank account. You must ensure sufficient funds are available on each payment date. Alternative payment arrangements may be available upon request."
        },
        {
          subtitle: "Failed Payments",
          text: "If a direct debit fails, you will be notified and a failed payment fee may be charged. You remain responsible for making the payment as soon as possible. Repeated failed payments may result in default proceedings."
        },
        {
          subtitle: "Financial Hardship",
          text: "If you experience financial difficulties, contact us immediately. We have hardship provisions and may be able to arrange alternative payment arrangements. Early communication is essential."
        }
      ]
    },
    {
      title: "5. Your Obligations",
      id: "obligations",
      content: [
        {
          subtitle: "Accurate Information",
          text: "You must provide accurate, complete, and truthful information in your loan application and throughout the loan term. Providing false or misleading information may result in loan cancellation and legal action."
        },
        {
          subtitle: "Notification of Changes",
          text: "You must notify us promptly of any material changes to your circumstances, including changes to contact details, business operations, financial position, or ability to meet repayments."
        },
        {
          subtitle: "Maintain Insurance",
          text: "If required by your loan agreement, you must maintain appropriate insurance coverage for your business and provide proof when requested."
        },
        {
          subtitle: "Comply with Laws",
          text: "You must use the loan funds lawfully and operate your business in compliance with all applicable laws and regulations."
        },
        {
          subtitle: "Access to Records",
          text: "You agree to provide us with access to financial records, bank statements, and other documents reasonably required to monitor the loan or verify compliance with the agreement."
        }
      ]
    },
    {
      title: "6. Security & Guarantees",
      id: "security",
      content: [
        {
          subtitle: "Secured Loans",
          text: "Some loans may be secured against business or personal assets. The security arrangements will be detailed in your loan contract and may include registered security interests over assets or property."
        },
        {
          subtitle: "Personal Guarantees",
          text: "Directors or business owners may be required to provide personal guarantees. By providing a guarantee, you agree to be personally liable for the loan if the business cannot repay."
        },
        {
          subtitle: "Security Enforcement",
          text: "In the event of default, we reserve the right to enforce security and recover amounts owed by selling secured assets or pursuing guarantors."
        }
      ]
    },
    {
      title: "7. Default & Consequences",
      id: "default",
      content: [
        {
          subtitle: "Events of Default",
          text: "Default occurs if you: fail to make repayments when due; breach any term of the loan agreement; provide false information; become insolvent or bankrupt; or if we reasonably believe the loan is at risk."
        },
        {
          subtitle: "Default Actions",
          text: "Upon default, we may: demand immediate repayment of the full outstanding balance; charge default interest and fees; report the default to credit bureaus; commence legal proceedings; and enforce security interests."
        },
        {
          subtitle: "Credit Reporting",
          text: "Defaults, late payments, and other credit-related information may be reported to credit reporting agencies, which may affect your credit rating and future borrowing capacity."
        },
        {
          subtitle: "Recovery Costs",
          text: "You are responsible for all reasonable costs we incur in recovering overdue amounts, including legal fees, collection agency fees, and enforcement costs."
        }
      ]
    },
    {
      title: "8. Responsible Lending",
      id: "responsible",
      content: [
        {
          subtitle: "Suitability Assessment",
          text: "We conduct assessments to determine if a loan is suitable and not unsuitable for you. This includes reviewing your financial position, requirements, and objectives to ensure you can meet repayments without substantial hardship."
        },
        {
          subtitle: "National Credit Code",
          text: "We comply with the National Consumer Credit Protection Act and the National Credit Code. These laws protect consumers and establish responsible lending obligations."
        },
        {
          subtitle: "Disclosure Requirements",
          text: "We provide you with all required disclosures including pre-contractual information, loan contracts, and account statements as required by law."
        }
      ]
    },
    {
      title: "9. Privacy & Data Protection",
      id: "privacy",
      content: [
        {
          subtitle: "Information Collection",
          text: "We collect and use personal and business information in accordance with our Privacy Policy and the Privacy Act 1988. Please refer to our Privacy Policy for detailed information."
        },
        {
          subtitle: "Credit Reporting",
          text: "We may obtain credit reports from credit reporting agencies and provide information to them as permitted by law. This includes credit applications, credit amounts, repayment history, and defaults."
        },
        {
          subtitle: "Data Security",
          text: "We implement security measures to protect your information. However, you are responsible for maintaining the confidentiality of your account credentials and notifying us of any unauthorized access."
        }
      ]
    },
    {
      title: "10. Website Use",
      id: "website",
      content: [
        {
          subtitle: "License to Use",
          text: "We grant you a limited, non-exclusive, non-transferable license to access and use our website for its intended purpose. You may not copy, modify, distribute, or commercially exploit the website content."
        },
        {
          subtitle: "Prohibited Activities",
          text: "You must not: use the website for unlawful purposes; attempt to gain unauthorized access; transmit viruses or malicious code; interfere with website functionality; or harvest data without permission."
        },
        {
          subtitle: "Intellectual Property",
          text: "All content, trademarks, logos, and intellectual property on our website are owned by or licensed to SimplyFunded Australia. Unauthorized use is prohibited."
        },
        {
          subtitle: "Third-Party Links",
          text: "Our website may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of external sites."
        }
      ]
    },
    {
      title: "11. Limitation of Liability",
      id: "liability",
      content: [
        {
          subtitle: "Service Availability",
          text: "While we strive to maintain continuous service, we do not guarantee uninterrupted access to our website or services. We may suspend or modify services for maintenance or other reasons without liability."
        },
        {
          subtitle: "Information Accuracy",
          text: "We endeavor to provide accurate information, but do not warrant that all information on our website is complete, current, or error-free. You should verify important information independently."
        },
        {
          subtitle: "Consequential Damages",
          text: "To the extent permitted by law, we are not liable for indirect, consequential, or incidental damages arising from your use of our services or inability to access services."
        },
        {
          subtitle: "Consumer Law Rights",
          text: "Nothing in these terms excludes, restricts, or modifies any consumer guarantees, rights, or remedies available under Australian Consumer Law or other applicable laws that cannot be excluded."
        }
      ]
    },
    {
      title: "12. Dispute Resolution",
      id: "disputes",
      content: [
        {
          subtitle: "Internal Dispute Resolution",
          text: "If you have a complaint or dispute, please contact us first. We have an internal dispute resolution process and will work with you to resolve issues promptly and fairly."
        },
        {
          subtitle: "External Dispute Resolution",
          text: "If we cannot resolve your complaint internally, you may refer the matter to the Australian Financial Complaints Authority (AFCA), a free independent dispute resolution service."
        },
        {
          subtitle: "AFCA Contact Details",
          text: "Australian Financial Complaints Authority - Website: www.afca.org.au | Phone: 1800 931 678 | Email: info@afca.org.au | Mail: GPO Box 3, Melbourne VIC 3001"
        }
      ]
    },
    {
      title: "13. Variations to Terms",
      id: "variations",
      content: [
        {
          subtitle: "Changes to Terms",
          text: "We may update these Terms and Conditions from time to time. Changes will be posted on our website with the updated 'Last Modified' date. Continued use of our services after changes constitutes acceptance."
        },
        {
          subtitle: "Loan Agreement Changes",
          text: "Changes to your specific loan agreement terms require mutual written consent, except where we have the right to make changes as specified in your loan contract (such as variable interest rate adjustments)."
        },
        {
          subtitle: "Notification",
          text: "For material changes affecting existing customers, we will provide reasonable notice as required by law, typically 30 days before changes take effect."
        }
      ]
    },
    {
      title: "14. General Provisions",
      id: "general",
      content: [
        {
          subtitle: "Governing Law",
          text: "These Terms and Conditions are governed by the laws of South Australia and the Commonwealth of Australia. You submit to the non-exclusive jurisdiction of the courts of South Australia."
        },
        {
          subtitle: "Severability",
          text: "If any provision of these terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect."
        },
        {
          subtitle: "Entire Agreement",
          text: "These Terms and Conditions, together with your loan contract and our Privacy Policy, constitute the entire agreement between you and SimplyFunded Australia regarding our services."
        },
        {
          subtitle: "Assignment",
          text: "We may assign or transfer our rights and obligations under these terms or your loan agreement without your consent. You may not assign your obligations without our prior written consent."
        },
        {
          subtitle: "Waiver",
          text: "Our failure to enforce any right or provision does not constitute a waiver of that right or provision. Waivers must be in writing to be effective."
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
              <Scale className="w-20 h-20 text-white mx-auto mb-4" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-2xl text-cyan-100 font-semibold">
              Transparent Terms for Your Business Funding
            </p>
            <p className="text-lg text-white/90 max-w-4xl mx-auto leading-relaxed">
              Please read these Terms and Conditions carefully before using SimplyFunded Australia&apos;s services or entering into a loan agreement. These terms outline your rights, obligations, and the conditions under which we provide business funding solutions.
            </p>
            <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
              <AlertTriangle className="w-4 h-4" />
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

      {/* Important Notice */}
      <section className="py-8 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-lg border-l-4 border-orange-500">
            <AlertTriangle className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Important Legal Notice</h3>
              <p className="text-gray-700 leading-relaxed">
                These Terms and Conditions are a legal contract between you and Morley Capital Australia Pty Ltd (trading as SimplyFunded Australia). 
                By using our services, you agree to be bound by these terms. If you do not understand any part of these terms, please seek independent legal or financial advice before proceeding.
              </p>
            </div>
          </div>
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

      {/* Key Highlights */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              Our <span className="text-cyan-600">Principles</span>
            </h2>
            <p className="text-xl text-gray-600">
              What guides us in creating fair and transparent lending terms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {keyHighlights.map((highlight, index) => (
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

      {/* Terms Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {termsSections.map((section, index) => (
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

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 text-center">
            <Download className="w-16 h-16 text-cyan-600 mx-auto mb-6" />
            <h3 className="text-3xl font-black text-gray-900 mb-4">
              Download Our Terms & Conditions
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Keep a copy of our Terms and Conditions for your records. We recommend reviewing these terms before applying for a loan.
            </p>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center gap-3">
              <Download className="w-6 h-6" />
              Download PDF Version
            </button>
          </div>
        </div>
      </section>

      {/* Contact & Help Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-12 shadow-2xl text-white">
            <div className="text-center mb-12">
              <Book className="w-16 h-16 mx-auto mb-6" />
              <h2 className="text-4xl font-black mb-4">
                Questions About These Terms?
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                We&apos;re here to help you understand your rights and obligations. Contact us for clarification or seek independent advice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <Mail className="w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Email Our Team</h4>
                <a href="mailto:legal@simplyfunded.com.au" className="hover:underline text-lg">
                  legal@simplyfunded.com.au
                </a>
                <p className="text-white/80 text-sm mt-3">
                  For legal and compliance inquiries
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <Phone className="w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Call Us</h4>
                <a href="tel:1300000000" className="hover:underline text-lg">
                  1300 000 000
                </a>
                <p className="text-white/80 text-sm mt-3">
                  Monday – Friday, 9am – 5pm AEST
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-3xl mx-auto">
                <h4 className="text-xl font-bold mb-4">External Dispute Resolution</h4>
                <p className="text-white/90 mb-4">
                  If you have a complaint that we cannot resolve, you can contact the Australian Financial Complaints Authority (AFCA):
                </p>
                <div className="space-y-2 text-white/90">
                  <p><strong>Website:</strong> www.afca.org.au</p>
                  <p><strong>Phone:</strong> 1800 931 678</p>
                  <p><strong>Email:</strong> info@afca.org.au</p>
                  <p><strong>Mail:</strong> GPO Box 3, Melbourne VIC 3001</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Legal Info */}
      <section className="py-12 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-start gap-4">
              <FileText className="w-12 h-12 text-cyan-600 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Morley Capital Australia Pty Ltd
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Trading As:</strong> SimplyFunded Australia</p>
                  <p><strong>ABN:</strong> XX XXX XXX XXX</p>
                  <p><strong>Australian Credit License:</strong> XXXXXX</p>
                  <p><strong>Registered Office:</strong> 232 Unley Road, Unley SA 5061, Australia</p>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <strong>Important:</strong> These Terms and Conditions do not replace or supersede the specific terms contained in your individual loan agreement. 
                    Your loan contract will include detailed terms specific to your loan including amount, interest rate, fees, and repayment schedule. 
                    In case of any conflict, your loan contract takes precedence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}