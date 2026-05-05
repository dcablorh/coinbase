import React from "react";
import cryptoSymbols from "../assets/images/cryptosymbols.png";

const CTA = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
          Take control of your money
        </h2>
        <p className="text-xl text-slate-600 mb-8">
          Start your crypto trading, and take control of your money.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
          />
          <button className="bg-[#0052ff] text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors whitespace-nowrap">
            Sign up
          </button>
        </div>
      </div>
      <div className="relative flex justify-center">
        <img
          src={cryptoSymbols}
          alt="Crypto Symbols"
          className="w-full max-w-lg h-auto drop-shadow-xl animate-fade-in"
        />
        <div className="absolute -z-10 inset-0 bg-blue-50/50 rounded-full blur-3xl opacity-60"></div>
      </div>
    </section>
  );
};

export default CTA;
