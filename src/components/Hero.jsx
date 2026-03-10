import React from "react";
import { motion } from "framer-motion";
import heroImage from "../assets/images/coinbase1.avif";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

const Hero = () => {
  const stats = [
    
    
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"
                  />
                ))}
              </div>
              <span className="text-blue-600 font-bold flex items-center gap-2 text-sm lg:text-base">
                Jump start your portfolio
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>

            <h1 className="text-5xl lg:text-8xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              The future of finance{" "}
              <span className="text-blue-600">is here.</span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              Buy, sell and manage your crypto on the world's most trusted
              exchange. Start your journey today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md group">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 focus:border-blue-600 focus:outline-none transition-all font-medium text-lg shadow-sm group-hover:shadow-md"
                />
              </div>
              <button className="bg-[#0052ff] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all hover:shadow-xl active:scale-95 whitespace-nowrap">
                Get started
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-500 font-medium">
              By signing up you agree to our{" "}
              <span className="text-blue-600 cursor-pointer">
                Terms and Conditions
              </span>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-[40px] blur-2xl -z-10 opacity-60 animate-pulse"></div>
            <img
              src={heroImage}
              alt="Coinbase Mobile App"
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] rounded-[48px] border-8 border-white"
            />

            {/* Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-2xl hidden xl:block border border-slate-50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Portfolio up
                  </p>
                  <p className="text-lg font-black text-slate-900">+24.5%</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-100 pt-16"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-6 p-6 rounded-3xl hover:bg-slate-50 transition-colors group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1">
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Internal icon for portfolio card
const TrendingUp = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

export default Hero;
