import { Link } from 'react-router-dom';
import { ShieldCheck, Search, CreditCard, Star, ArrowRight, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
      {/* Breadcrumb Pill */}
      <div className="inline-flex items-center gap-2 bg-white/90 border border-sky-100 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-500 shadow-2xs mb-6">
        <span>Home</span>
        <span>/</span>
        <span className="text-sky-600 font-semibold">Service Marketplace</span>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Hero Column */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-2 bg-sky-100/80 text-sky-700 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg">
            Marketplace Platform
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Service <br />
            Marketplace <br />
            <span className="text-sky-600">Platform</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            A trusted Pakistani super-app marketplace for verified home & health provider listings,
            real-time service bookings, live status tracking, and instant wallet payments.
          </p>

          {/* Tech / Feature Pills */}
          <div className="flex flex-wrap gap-2">
            {['Verified Providers', 'Real-Time Socket.IO', 'Sahulat Wallet', 'Home & Health'].map((tag) => (
              <span
                key={tag}
                className="bg-white border border-slate-200 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full shadow-2xs"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/services"
              className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-sky-500/30 flex items-center gap-2 transition"
            >
              Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/jobs"
              className="bg-white hover:bg-sky-50 text-slate-800 border border-slate-200 font-semibold px-6 py-3.5 rounded-full transition"
            >
              Apply as Provider
            </Link>
          </div>
        </div>

        {/* Right Showcase Preview Card (Matching Reference Layout) */}
        <div className="lg:col-span-6">
          <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-2xl shadow-sky-900/10">
            {/* Floating Badge Top Right */}
            <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 bg-white border border-sky-100 shadow-lg rounded-2xl px-4 py-2.5">
              <ShieldCheck className="w-5 h-5 text-sky-500" />
              <div>
                <p className="text-xs font-bold text-slate-800">Secure Payments</p>
                <p className="text-[10px] text-slate-400">Idempotent Wallet</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900 leading-snug">
                  Find the perfect <span className="text-sky-500">service</span> for your needs
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Connect with background-verified electricians, AC technicians, home nurses, and tutors across Karachi.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <Search className="w-4 h-4 text-sky-600 mb-1" />
                    <p className="text-xs font-bold text-slate-800">Browse Services</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <ShieldCheck className="w-4 h-4 text-sky-600 mb-1" />
                    <p className="text-xs font-bold text-slate-800">Verified Pros</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <CreditCard className="w-4 h-4 text-sky-600 mb-1" />
                    <p className="text-xs font-bold text-slate-800">Wallet Receipt</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <Clock className="w-4 h-4 text-sky-600 mb-1" />
                    <p className="text-xs font-bold text-slate-800">Live Tracking</p>
                  </div>
                </div>
              </div>

              {/* Mini Live Booking Preview Card */}
              <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl p-5 text-white space-y-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
                    Live Tracking
                  </span>
                  <span className="text-xs font-mono font-bold">#SH-2026-0001</span>
                </div>
                <div>
                  <p className="text-xs text-sky-100">Active Service</p>
                  <h3 className="font-bold text-base">Split AC Master Service</h3>
                </div>
                <div className="bg-white/15 rounded-xl p-3 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-sky-100">Provider</span>
                    <span className="font-semibold">Usman Tariq ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sky-100">Status</span>
                    <span className="font-bold text-amber-200">● On the way</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sky-100">Amount</span>
                    <span className="font-bold">PKR 2,500</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-sky-100">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>4.9 Top Rated Professionals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
