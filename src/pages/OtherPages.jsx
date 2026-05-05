import React from "react";
import { motion } from "framer-motion";

const PageTemplate = ({ title, subtitle, content }) => (
  <div className="pt-32 pb-20 bg-white min-h-screen">
    <div className="max-w-7xl mx-auto px-6">
      <header className="mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl lg:text-8xl font-black text-slate-900 mb-8 tracking-tighter"
        >
          {title}
        </motion.h1>
        <p className="text-2xl text-slate-600 max-w-3xl leading-relaxed font-medium">
          {subtitle}
        </p>
      </header>
      <div className="bg-slate-50 rounded-[48px] p-12 lg:p-24">{content}</div>
    </div>
  </div>
);

const Individuals = () => (
  <PageTemplate
    title="For Individuals"
    subtitle="The world's most trusted way to buy, sell, and manage crypto. Join 100+ million people."
    content={
      <div className="grid md:grid-cols-2 gap-12">
        <div className="p-10 bg-white rounded-3xl shadow-sm space-y-4">
          <h3 className="text-2xl font-bold">Coinbase App</h3>
          <p className="text-slate-500">
            Everything you need to buy and sell crypto in one place.
          </p>
        </div>
        <div className="p-10 bg-white rounded-3xl shadow-sm space-y-4">
          <h3 className="text-2xl font-bold">Coinbase Wallet</h3>
          <p className="text-slate-500">
            Your keys, your crypto. Take control of your digital identity.
          </p>
        </div>
      </div>
    }
  />
);

const Businesses = () => (
  <PageTemplate
    title="For Businesses"
    subtitle="Built for institutions, managed by experts. The most liquid crypto exchange on the planet."
    content={
      <div className="grid md:grid-cols-3 gap-8">
        {["Prime", "Commerce", "Asset Hub"].map((item) => (
          <div
            key={item}
            className="p-10 bg-white rounded-3xl shadow-sm text-center"
          >
            <h3 className="text-xl font-bold mb-2">{item}</h3>
            <p className="text-sm text-slate-500">
              Professional solutions for global enterprises.
            </p>
          </div>
        ))}
      </div>
    }
  />
);

const Developers = () => (
  <PageTemplate
    title="For Developers"
    subtitle="Build the future of finance with our robust APIs and SDKs."
    content={
      <div className="bg-slate-900 rounded-3xl p-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 blur-[120px] opacity-20"></div>
        <pre className="text-sm font-mono text-blue-400 mb-8">
          <code>npm install @coinbase/wallet-sdk</code>
        </pre>
        <h3 className="text-3xl font-bold mb-4">Start Building on Base</h3>
        <p className="text-slate-400 mb-8 max-w-lg">
          Base is a secure, low-cost, builder-friendly Ethereum L2 built to
          bring the next billion users onchain.
        </p>
        <button className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold">
          Read Docs
        </button>
      </div>
    }
  />
);

const Company = () => (
  <PageTemplate
    title="Our Company"
    subtitle="We are building the future of money. Transparency and security since 2012."
    content={
      <div className="space-y-12">
        <div className="max-w-2xl">
          <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
          <p className="text-xl text-slate-600">
            To increase economic freedom in the world. We believe that by
            creating an open financial system, we can empower individuals across
            the globe.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded", val: "2012" },
            { label: "Users", val: "108M+" },
            { label: "Assets", val: "$130B+" },
            { label: "Employees", val: "4,500+" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold">{stat.val}</div>
              <div className="text-sm text-slate-500 font-bold uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    }
  />
);

export { Individuals, Businesses, Developers, Company };
