import React from 'react';
import { BookOpen, TrendingUp, Calendar, ArrowRight, Clock, Search, Phone, DollarSign, CheckCircle, Zap, ChevronRight, FileText } from 'lucide-react';
import Link from 'next/link';

export default function BlogsPage() {
  const blogs = [
    {
      title: "Cash Flow Crisis? How to Keep Your Business Afloat in 2025?",
      description: "Cash flow is the lifeblood of any business, but unexpected expenses and slow payments can create financial strain. This blog explores practical strategies and funding solutions to help SMEs stay financially stable in 2025",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800",
      category: "Cash Flow",
      date: "March 15, 2025",
      readTime: "5 min read",
      color: "#2B5FCC"
    },
    {
      title: "Australian Business Loan Trends 2025: What SMEs Need to Know",
      description: "The Australian business financing landscape is evolving rapidly. This article explores the latest business loan trends, interest rate updates, and new funding options available for SMEs in 2025",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      category: "Trends",
      date: "March 10, 2025",
      readTime: "6 min read",
      color: "#4D7FFF"
    },
    {
      title: "Government Grants vs. Business Loans: Which is the Better Funding Option?",
      description: "When should you apply for a business loan, and when is a government grant a better alternative? We break down the pros and cons to help you make an informed decision.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
      category: "Funding Options",
      date: "March 5, 2025",
      readTime: "7 min read",
      color: "#3B9FDC"
    },
    {
      title: "How to Protect Your Cash Flow in a High-Interest Market",
      description: "With interest rates on the rise, managing cash flow has become a top priority for business owners. Finding the right funding solutions can mean the difference between thriving and struggling",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800",
      category: "Financial Strategy",
      date: "February 28, 2025",
      readTime: "5 min read",
      color: "#2E4FFF"
    }
  ];

  const process = [
    {
      icon: <Clock className="w-10 h-10" />,
      title: "Quick and Easy Application",
      description: "Complete your application in just a few minutes with our simple online process. No lengthy forms or confusing steps—just a smooth start toward getting the funds you need.",
      color: "#2B5FCC"
    },
    {
      icon: <Search className="w-10 h-10" />,
      title: "Simple Call – Expert Funding Help",
      description: "A brief call with one of our funding specialists is all it takes to discuss your goals. We’ll guide you through the process and ensure you have the support you need to succeed.",
      color: "#4D7FFF"
    },
    {
      icon: <Phone className="w-10 h-10" />,
      title: "Fast and Efficient Funding Review",
      description: "Our underwriting team works quickly to review your details and determine your funding options. Expect transparent communication and a rapid turnaround every time.",
      color: "#3B9FDC"
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: "Funds Sent to Your Business Account",
      description: "Once approved, your funds are deposited directly into your business account—fast and secure. You’ll have immediate access to the capital required to move your business forward.",
      color: "#2E4FFF"
    }
  ];

  const requirements = [
    { text: "Australian Business Number" },
    { text: "Minimum 6 months in business" },
    { text: "$5,000 Average Monthly Turnover" }
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #1E1F47 100%)' }}>
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(77, 127, 255, 0.15)' }}></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ background: 'rgba(59, 159, 220, 0.1)', animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-10">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <BookOpen className="w-20 h-20 text-white mx-auto mb-4" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              Blogs
            </h1>
            <p className="text-2xl font-semibold" style={{ color: '#3B9FDC' }}>
              Expert Insights, Financial Advice, and Business Loan Strategies for Success
            </p>
            <p className="text-lg max-w-4xl mx-auto leading-relaxed" style={{ color: '#F8F8FF' }}>
              Learn How to Secure Fast, Flexible, and Low-Interest Business Loans for Growth, Cash Flow Management, and Business Expansion
            </p>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold mb-4" style={{ color: '#0B0B14' }}>
              Business News, <span style={{ color: '#2B5FCC' }}>Trends and Tips</span>
            </h2>
            <p className="text-lg max-w-5xl mx-auto leading-relaxed" style={{ color: '#1E1F47' }}>
              Welcome to the <span className="font-bold" style={{ color: '#2B5FCC' }}>SimplyFunded Blog</span>, your go-to resource for expert advice on business funding, cash flow management, and SME growth strategies. Whether you&apos;re looking for tips on securing a small business loan, understanding merchant cash advances, or optimizing your working capital, we&apos;ve got you covered. Explore industry trends, expert insights, and practical strategies to help your business succeed. <span className="font-bold">Stay ahead—read our latest articles today!</span>
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="py-20" style={{ background: '#F8F8FF' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog, index) => (
              <article
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg" style={{ background: blog.color }}>
                    {blog.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm mb-4" style={{ color: '#1E1F47', opacity: 0.7 }}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 leading-tight transition-colors" style={{ color: '#0B0B14' }}>
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="leading-relaxed mb-6" style={{ color: '#1E1F47' }}>
                    {blog.description}
                  </p>

                  {/* Read More Button */}
                  <button className="inline-flex items-center gap-2 font-bold group-hover:gap-4 transition-all" style={{ color: '#2B5FCC' }}>
                    Read more
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Bottom Accent */}
                <div className="h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: blog.color }}></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-8 md:p-12 text-center shadow-2xl" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
            <h3 className="text-3xl font-extrabold text-white mb-4">
              Stay Updated with Our Latest Insights
            </h3>
            <p className="text-lg mb-8" style={{ color: '#F8F8FF' }}>
              Subscribe to our newsletter and never miss expert business funding advice
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-white flex-1 px-6 py-4 rounded-full focus:outline-none"
                style={{ color: '#0B0B14' }}
              />
              <button className="bg-white px-8 py-4 rounded-full font-bold transition shadow-lg hover:shadow-xl transform hover:scale-105" style={{ color: '#2B5FCC' }}>
                Subscribe
              </button>
            </div>
          </div>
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
              Four simple steps to get your business funded
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto" style={{ background: step.color }}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-center" style={{ color: '#0B0B14' }}>
                  {step.title}
                </h3>
               <p
  className="text-sm leading-relaxed text-justify"
  style={{ color: '#1E1F47' }}
>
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
              If you have...
            </h2>
            <p className="text-xl" style={{ color: '#F8F8FF' }}>
              You&apos;re ready to get funded with SimplyFunded
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {requirements.map((req, index) => (
              <div
                key={index}
                className="rounded-3xl p-8 text-center border transition-all transform hover:-translate-y-2"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  backdropFilter: 'blur(10px)',
                  borderColor: 'rgba(255, 255, 255, 0.2)' 
                }}
              >
                <CheckCircle className="w-12 h-12 mx-auto mb-4" style={{ color: '#3B9FDC' }} />
                <p className="text-xl font-semibold text-white">
                  {req.text}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/apply" className="bg-white px-12 py-5 rounded-full text-xl font-bold transition shadow-2xl hover:shadow-3xl transform hover:scale-105 inline-flex items-center gap-3" style={{ color: '#2B5FCC' }}>
              Apply Now
              <ChevronRight className="w-6 h-6" />
            </Link>
            <p className="mt-6 text-sm" style={{ color: '#F8F8FF', opacity: 0.9 }}>
              ✓ Apply in less than a minute  •  ✓ Get funded in 24 hours  •  ✓ No hidden fees
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: '#0B0B14' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold text-white mb-6">
            Ready to Fuel Your Business Growth?
          </h2>
          <p className="text-xl mb-8" style={{ color: '#F8F8FF', opacity: 0.9 }}>
            Join hundreds of Australian SMEs who trust SimplyFunded for fast, flexible funding solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="text-white px-10 py-4 rounded-full text-lg font-bold transition shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #2B5FCC 0%, #4D7FFF 100%)' }}>
              Apply Now
              <Zap className="w-5 h-5" />
            </Link>
            {/* <button className="border-2 text-white px-10 py-4 rounded-full text-lg font-bold transition inline-flex items-center justify-center gap-2" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
              <FileText className="w-5 h-5" />
              View More Blogs
            </button> */}
          </div>
        </div>
      </section>
    </div>
  );
}