import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Building2, Factory, Boxes, Globe2, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      title: 'Manufacturing',
      desc: 'Reduce scrap, monetize surplus, and standardize re-use flows.',
      icon: Factory,
    },
    {
      title: 'Logistics & Warehousing',
      desc: 'Consolidate returns, repack materials, and optimize transfers.',
      icon: Boxes,
    },
    {
      title: 'Enterprises',
      desc: 'Cross-plant visibility, governance, and sustainability reporting.',
      icon: Building2,
    },
    {
      title: 'Global Supply',
      desc: 'Source verified second-life inputs and expand your vendor base.',
      icon: Globe2,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link to="/signup" className="flex items-center space-x-2 text-green-700 font-bold text-xl">
            <Recycle className="w-7 h-7" />
            <span className="text-gray-900">ReCircle</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
            <Link to="/platform" className="text-gray-500 hover:text-gray-900">Platform</Link>
            <Link to="/solutions" className="text-green-700">Solutions</Link>
            <Link to="/resources" className="text-gray-500 hover:text-gray-900">Resources</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Solutions for every team</h1>
            <p className="mt-3 text-lg text-gray-600">
              Tailored workflows and governance to meet the needs of manufacturing, logistics, and enterprise operations.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">Proven in global operations</span>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#143d24] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-white">
            <h3 className="text-2xl font-extrabold mb-1">See how ReCircle fits your team</h3>
            <p className="text-green-50/80 text-sm">Explore the marketplace and start a pilot with your workflows.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/signup" className="px-5 py-2.5 rounded-xl bg-white text-green-700 font-bold hover:bg-gray-50 transition shadow-sm">
              Create Account
            </Link>
            <Link to="/marketplace" className="px-5 py-2.5 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition shadow-sm inline-flex items-center">
              Go to Marketplace <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
