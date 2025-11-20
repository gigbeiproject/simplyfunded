import React from 'react';
import { Zap, Shield, Users, TrendingUp, CheckCircle, Clock, FileText, Phone, DollarSign, Target, Heart, Award, Briefcase, ChevronRight, Star, Building } from 'lucide-react';
import Link from 'next/link';

export default function AboutUsPage() {
  const values = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Fast & Flexible",
      description: "Quick approvals and funding within 24 hours"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Human-Centered",
      description: "We assess potential, not just credit scores"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Transparent",
      description: "No hidden fees or unexpected surprises"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "SME Focused",
      description: "Dedicated support for Australian small and medium businesses"
    }
  ];

  const process = [
    {
      icon: <FileText className="w-10 h-10" />,
      title: "Quick and Easy Application",
      description: "Apply in under a minute with our online form, just enter your business name, contact details, and funding requirements.",
      step: "01"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Fast Funding Support",
      description: "Our team contacts you to confirm your needs and guide you through the process.",
      step: "02"
    },
    {
      icon: <Clock    className="w-10 h-10" />,
      title: "Efficient Assessment",
      description: "We review your application quickly and determine the loan amount that best supports your business growth.",
      step: "03"
    },
    {
      icon: <Building  className="w-10 h-10" />,
      title: "Funding Direct to Your Bank Account",
      description: "Receive your business loan in as little as 24 hours. Use it to manage cash flow, invest in growth, or seize new opportunities.",
      step: "04"
    }
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl" style={{ background: 'rgba(77, 127, 255, 0.15)' }}></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(59, 159, 220, 0.1)' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <span className="text-white px-6 py-2 rounded-full text-sm font-semibold" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}>
                About Us
              </span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              Funding delivered Faster,<br />
              <span style={{ color: '#3B9FDC' }}>Direct from the lender</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: '#F8F8FF' }}>
              At SimplyFunded, we make business finance simple, fast, flexible and hassle-free. Our funding solutions are tailored to your business needs, helping you grow without the red tape.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#F8F8FF' }}>Fast</span>
              <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#F8F8FF' }}>Secure</span>
              <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#F8F8FF' }}>SME-Focused</span>
              <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#F8F8FF' }}>24hr Funding</span>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="#F8F8FF"/>
          </svg>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image/Graphic */}
            <div className="relative">
              <div className="rounded-3xl p-12 shadow-2xl" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition">
                    <TrendingUp className="w-12 h-12 mb-3" style={{ color: '#2B5FCC' }} />
                    <p className="text-2xl font-bold" style={{ color: '#0B0B14' }}>Fast</p>
                    <p style={{ color: '#1E1F47' }}>Approvals</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition">
                    <Shield className="w-12 h-12 mb-3" style={{ color: '#4D7FFF' }} />
                    <p className="text-2xl font-bold" style={{ color: '#0B0B14' }}>Secure</p>
                    <p style={{ color: '#1E1F47' }}>Process</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition">
                    <Users className="w-12 h-12 mb-3" style={{ color: '#3B9FDC' }} />
                    <p className="text-2xl font-bold" style={{ color: '#0B0B14' }}>SME</p>
                    <p style={{ color: '#1E1F47' }}>Focused</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition">
                    <Zap className="w-12 h-12 mb-3" style={{ color: '#2E4FFF' }} />
                    <p className="text-2xl font-bold" style={{ color: '#0B0B14' }}>24hrs</p>
                    <p style={{ color: '#1E1F47' }}>Funding</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <h2 className="text-5xl font-extrabold" style={{ color: '#0B0B14' }}>
                Who We Are
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: '#1E1F47' }}>
                We provide <span className="font-semibold" style={{ color: '#2B5FCC' }}>fast, hassle-free funding</span> for Australian businesses. With a deep understanding of the financial challenges SMEs face, we offer flexible funding solutions tailored to your needs.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#1E1F47' }}>
                Our goal is to remove barriers, ensuring fast approvals and straightforward processes so you can focus on growing your business.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: '#F8F8FF', color: '#2B5FCC', border: '2px solid #4D7FFF' }}>Fast Approvals</span>
                <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: '#F8F8FF', color: '#2E4FFF', border: '2px solid #2E4FFF' }}>Flexible Terms</span>
                <span className="px-4 py-2 rounded-full font-semibold text-sm" style={{ background: '#F8F8FF', color: '#3B9FDC', border: '2px solid #3B9FDC' }}>No Hidden Fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Our Core Values
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#1E1F47' }}>
              What sets us apart and drives everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2" style={{ border: '1px solid #F5F5F5' }}>
                <div className="mb-4" style={{ color: '#2B5FCC' }}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B0B14' }}>
                  {value.title}
                </h3>
                <p style={{ color: '#1E1F47' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1E1F47 0%, #2B5FCC 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-full" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}>
                <Target className="w-5 h-5" />
                <span className="font-semibold">Our Mission</span>
              </div>
              <h2 className="text-5xl font-extrabold text-white leading-tight">
                Empowering Australian SMEs with Flexible, Human-Centered Funding
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: '#F8F8FF' }}>
                At SimplyFunded, we envision a future where every Australian small and medium-sized business (SME) has seamless access to the funding they need to grow, innovate, and thrive, without the barriers of traditional lending.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#F8F8FF' }}>
                We strive to be the go-to funding partner for SMEs, offering flexible, accessible, and human-centered financial solutions that empower businesses to scale on their own terms.
              </p>
            </div>

            <div className="rounded-3xl p-8" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#3B9FDC' }} />
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Human Approach</h4>
                    <p style={{ color: '#F8F8FF', opacity: 0.9 }}>We assess each business on its unique potential rather than rigid credit scores</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#3B9FDC' }} />
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Simple & Transparent</h4>
                    <p style={{ color: '#F8F8FF', opacity: 0.9 }}>Fixed-term business loans with no hidden fees or surprises</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#3B9FDC' }} />
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Growth Partner</h4>
                    <p style={{ color: '#F8F8FF', opacity: 0.9 }}>Beyond funding, free business health checks to optimize your operations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: '#F5F5F5', color: '#2B5FCC' }}>
              <Award className="w-5 h-5" />
              <span className="font-semibold">Our Vision</span>
            </div>
            <h2 className="text-4xl font-extrabold mb-6" style={{ color: '#0B0B14' }}>
              Transforming Business Finance for Australian SMEs
            </h2>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{ color: '#1E1F47' }}>
              Through innovation and a commitment to SME success, we are shaping a future where funding is not just a transaction but a partnership for growth, driving long-term prosperity for businesses across Australia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl p-8 text-center" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#2B5FCC' }}>
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B0B14' }}>Innovation</h3>
              <p  style={{ color: '#1E1F47' }}>Modern solutions for business finance</p>
            </div>
            <div className="rounded-2xl p-8 text-center" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#2B5FCC' }}>
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B0B14' }}>Partnership</h3>
              <p style={{ color: '#1E1F47' }}>Building long-term relationships with our clients</p>
            </div>
            <div className="rounded-2xl p-8 text-center" style={{ background: 'linear-gradient(135deg, #F5F5F5 0%, #F8F8FF 100%)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#2B5FCC' }}>
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: '#0B0B14' }}>Growth</h3>
              <p style={{ color: '#1E1F47' }}>Fueling prosperity for Australian businesses</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20" style={{ background: '#0B0B14' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-white mb-4">
              Our Process
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#F8F8FF', opacity: 0.9 }}>
              Simple, transparent, and designed for your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative rounded-2xl p-8 hover:bg-opacity-15 transition-all group" style={{ background: 'rgba(43, 95, 204, 0.1)', border: '1px solid rgba(77, 127, 255, 0.2)' }}>
                <div className="absolute -top-6 -left-6 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
                  <span className="text-2xl font-extrabold text-white">{step.step}</span>
                </div>
                <div className="mb-4 ml-12" style={{ color: '#3B9FDC' }}>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="leading-relaxed" style={{ color: '#F8F8FF', opacity: 0.8 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-extrabold text-white mb-4">
              Eligibility Snapshot
            </h2>
            <p className="text-xl mb-6" style={{ color: '#F8F8FF' }}>
              You&apos;re ready to get funded with SimplyFunded if you meet these simple requirements.
            </p>

            <div className="rounded-3xl p-8 text-left inline-block mx-auto shadow-lg max-w-2xl" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <ul className="space-y-3 text-lg leading-relaxed text-white">
                <li>
                  <strong className="text-white">Minimum Trading History:</strong>
                  <ul className="ml-6 list-disc">
                    <li>Limited Company: <span className="font-semibold">6 months</span></li>
                    <li>Sole Trader: <span className="font-semibold">12 months</span></li>
                  </ul>
                </li>
                <li>
                  <strong className="text-white">Minimum Monthly Revenue:</strong>{' '}
                  <span className="font-semibold">$5,000</span>
                </li>
                <li>
                  <strong className="text-white">Loan Range:</strong>{' '}
                  <span className="font-semibold">$5,000 – $200,000</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/apply" className="bg-white hover:bg-opacity-90 px-12 py-5 rounded-full text-xl font-bold transition shadow-2xl transform hover:scale-105 inline-flex items-center gap-3" style={{ color: '#2B5FCC' }}>
              Apply Now
              <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold mb-6" style={{ color: '#0B0B14' }}>
            Fuel Your Business Growth with SimplyFunded
          </h2>
          <p className="text-xl mb-8 leading-relaxed" style={{ color: '#1E1F47' }}>
           Secure the funding your business needs: fast, flexible and completely stress-free.
            Whether you&apos;re aiming to expand, improve cash flow, or invest in new opportunities,
            SimplyFunded is your trusted partner in growth.
          </p>
<div className="mb-8 flex flex-col items-center">
  <div className="space-y-4 w-full sm:w-auto text-left">
    <div className="flex items-center justify-start gap-3">
      <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#2B5FCC' }} />
      <p className="text-base sm:text-lg" style={{ color: '#1E1F47' }}>
        No hidden fees or unnecessary rejections
      </p>
    </div>

    {/* <div className="flex items-center justify-start gap-3">
      <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#2B5FCC' }} />
      <p className="text-base sm:text-lg" style={{ color: '#1E1F47' }}>
        Minimum 25% business ownership required
      </p>
    </div> */}

    <div className="flex items-center justify-start gap-3">
      <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#2B5FCC' }} />
      <p className="text-base sm:text-lg" style={{ color: '#1E1F47' }}>
        Minimum monthly revenue of $5,000
      </p>
    </div>
  </div>
</div>



          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="text-white px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}