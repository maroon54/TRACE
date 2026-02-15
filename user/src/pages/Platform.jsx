import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Gauge, BarChart3, PlugZap, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Platform() {
  const features = [
    {
      title: 'Real-time Tracking',
      desc: 'Monitor material flows with high-frequency telemetry and auditable logs.',
      icon: Gauge,
    },
    {
      title: 'Analytics & Insights',
      desc: 'Forecast supply, optimize recovery, and quantify carbon savings.',
      icon: BarChart3,
    },
    {
      title: 'Integrations',
      desc: 'Native connectors and webhooks to sync with your ERP and data warehouse.',
      icon: PlugZap,
    },
    {
      title: 'Security & Compliance',
      desc: 'Role-based access, SSO/SAML, audit trails, and ISO-aligned controls.',
      icon: ShieldCheck,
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
            <Link to="/platform" className="text-green-700">Platform</Link>
            <Link to="/solutions" className="text-gray-500 hover:text-gray-900">Solutions</Link>
            <Link to="/resources" className="text-gray-500 hover:text-gray-900">Resources</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">A platform built for circular operations</h1>
            <p className="mt-3 text-lg text-gray-600">
              From real-time tracking to enterprise-grade integrations, ReCircle centralizes your surplus lifecycle.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">Trusted by verified enterprises</span>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#143d24] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-white">
            <h3 className="text-2xl font-extrabold mb-1">Experience the platform</h3>
            <p className="text-green-50/80 text-sm">Create your account and start listing materials in minutes.</p>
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
