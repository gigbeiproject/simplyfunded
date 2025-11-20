import React from 'react';
import { Shield, Lock, CheckCircle, Smartphone, Users, TrendingUp, DollarSign } from 'lucide-react';

export default function FintechLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-400 via-cyan-500 to-teal-500 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-8 right-8 w-20 h-20 bg-pink-600 rounded-full"></div>
        <div className="absolute top-12 right-4 grid grid-cols-3 gap-1">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-cyan-700/30 rounded-full"></div>
          ))}
        </div>
        <div className="absolute top-20 left-8 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-white/20 rounded-full"></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Phone Mockup */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-80 h-[600px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  {/* Screen */}
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Status Bar */}
                    <div className="bg-cyan-500 px-6 py-3 flex justify-between items-center">
                      <span className="text-xs text-white">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-4 bg-white/80 rounded"></div>
                        <div className="w-4 h-4 bg-white/80 rounded"></div>
                      </div>
                    </div>

                    {/* App Content */}
                    <div className="p-4 space-y-4">
                      {/* Header */}
                      <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-2xl p-4 text-white">
                        <p className="text-sm opacity-90">Good morning, Chris</p>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-3xl font-bold">$2,548</span>
                          <span className="text-sm">+$127</span>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-600">Banking</p>
                          <p className="text-lg font-bold">$2,841.47</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-600">Investing</p>
                          <p className="text-lg font-bold">$841.47</p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 rounded-xl p-3 text-center">
                          <div className="w-8 h-8 bg-cyan-500 rounded-full mx-auto mb-2"></div>
                          <p className="text-xs font-medium">Round Ups</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3 text-center">
                          <div className="w-8 h-8 bg-purple-500 rounded-full mx-auto mb-2"></div>
                          <p className="text-xs font-medium">Investments</p>
                        </div>
                      </div>

                      {/* Balance Cards */}
                      <div className="space-y-2">
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-600">Cash in hand</p>
                          <p className="text-xl font-bold">+1,824</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-600">Invested in Crypto</p>
                          <p className="text-xl font-bold">+1,278,240</p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="w-12 h-12 bg-cyan-500 rounded-full -mt-4"></div>
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight">
                Your money works better when it&apos;s all in one app.
              </h1>
              <div className="inline-block bg-white rounded-full px-6 py-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📱</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Scan the QR code with</p>
                    <p className="font-bold text-gray-900">your phone camera</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-cyan-400 via-cyan-500 to-teal-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <h2 className="text-5xl font-black text-white leading-tight mb-4">
                We&apos;ve helped our members in a big way.
              </h2>
            </div>

            {/* Right - Stats Grid */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-5xl font-black text-white mb-2">11.7M</p>
                <p className="text-white/90 text-lg">SoFi members</p>
              </div>
              <div>
                <p className="text-5xl font-black text-white mb-2">12.5B+</p>
                <p className="text-white/90 text-lg">in interest earned</p>
              </div>
              <div>
                <p className="text-5xl font-black text-white mb-2">$33B+</p>
                <p className="text-white/90 text-lg">in debt paid off</p>
              </div>
              <div>
                <p className="text-5xl font-black text-white mb-2">$117B+</p>
                <p className="text-white/90 text-lg">in funded loans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured In Section */}
      <section className="bg-gradient-to-br from-cyan-400 via-cyan-500 to-teal-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/80 text-sm text-center mb-6">As featured in</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="text-white font-bold text-2xl">CNBC</div>
            <div className="text-white font-bold text-2xl">Forbes</div>
            <div className="text-white font-bold text-2xl">NerdWallet</div>
            <div className="text-white font-bold text-2xl">REAL SIMPLE</div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute bottom-8 right-8 grid grid-cols-3 gap-1">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-cyan-500/30 rounded-full"></div>
          ))}
        </div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-yellow-400 rounded-full opacity-80"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Safe/Vault Illustration */}
            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                {/* Vault Body */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-3xl shadow-2xl transform rotate-6">
                  <div className="absolute inset-4 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-2xl"></div>
                </div>
                
                {/* Vault Door */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-700 rounded-full shadow-2xl">
                    {/* Lock Center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-4 border-gray-600 shadow-inner">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 bg-gray-700 rounded-full border-2 border-gray-500"></div>
                        </div>
                        {/* Lock Dial Lines */}
                        {[...Array(12)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-4 bg-gray-600 top-2 left-1/2 transform -translate-x-1/2 origin-bottom"
                            style={{ transform: `translateX(-50%) rotate(${i * 30}deg)` }}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Lock Handle */}
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <div className="w-12 h-3 bg-gray-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Security Info */}
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-white leading-tight">
                We&apos;re serious about security.
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">24/7 account monitoring</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">FDIC insurance on checking & savings accounts up to $250k*</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">SIPC insurance protecting up to $500k*</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}