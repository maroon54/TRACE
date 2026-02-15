import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, BookOpen, FileText, PlayCircle, LifeBuoy, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Resources() {
  const resources = [
    {
      title: 'Documentation',
      desc: 'APIs, SDKs, webhooks, and data models to integrate with your stack.',
      icon: BookOpen,
      href: '#',
      cta: 'View Docs',
    },
    {
      title: 'Guides',
      desc: 'Step-by-step playbooks for onboarding, listings, and orders.',
      icon: FileText,
      href: '#',
      cta: 'Browse Guides',
    },
    {
      title: 'Tutorials',
      desc: 'Short videos that walk through common product workflows.',
      icon: PlayCircle,
      href: '#',
      cta: 'Watch Tutorials',
    },
    {
      title: 'Support',
      desc: 'Knowledge base, status page, and contacting our team.',
      icon: LifeBuoy,
      href: '#',
      cta: 'Get Support',
    },
  ];

  const articles = [
    { title: 'Getting started with listings', tag: 'Guide' },
    { title: 'Optimizing surplus recovery', tag: 'Article' },
    { title: 'Order workflows and SLAs', tag: 'Guide' },
    { title: 'API quickstart in 10 minutes', tag: 'Tutorial' },
    { title: 'Security & compliance overview', tag: 'Security' },
    { title: 'Case study: 30% lower waste', tag: 'Case Study' },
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
            <Link to="/solutions" className="text-gray-500 hover:text-gray-900">Solutions</Link>
            <Link to="/resources" className="text-green-700">Resources</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Resources</h1>
            <p className="mt-3 text-lg text-gray-600">
              Documentation, guides, and tutorials to help you launch faster and scale your circular operations.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">Verified enterprise-grade platform</span>
          </div>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.title} className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{r.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{r.desc}</p>
                <a href={r.href} className="inline-flex items-center text-sm font-bold text-green-700 group-hover:text-green-800">
                  {r.cta}
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Articles / Latest */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Latest from the library</h2>
          <a href="#" className="text-sm font-semibold text-green-700 hover:text-green-800">View all</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article key={a.title} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
              <div className="text-[11px] font-bold uppercase tracking-wider text-green-700 bg-green-50 inline-block px-2 py-1 rounded-full mb-3">
                {a.tag}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{a.title}</h3>
              <p className="text-sm text-gray-600 mb-4">Quick insights, best practices, and patterns we see across the network.</p>
              <a href="#" className="inline-flex items-center text-sm font-bold text-green-700 hover:text-green-800">
                Read more <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#143d24] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-white">
            <h3 className="text-2xl font-extrabold mb-1">Ready to get started?</h3>
            <p className="text-green-50/80 text-sm">Create your account in minutes and access the marketplace.</p>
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
