import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Lightbulb,
  TrendingUp,
  Play,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Crypto Basics",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
    desc: "Understand the fundamentals of blockchain and digital assets.",
  },
  {
    title: "Tips & Tutorials",
    icon: Lightbulb,
    color: "bg-yellow-100 text-yellow-600",
    desc: "Expert advice on how to trade, secure, and manage your crypto.",
  },
  {
    title: "Market Updates",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
    desc: "Stay informed with the latest trends and news in the crypto space.",
  },
];

const articles = [
  {
    title: "What is Bitcoin?",
    desc: "Learn about the world's first cryptocurrency.",
    category: "Basics",
    time: "5 min read",
  },
  {
    title: "How to set up a wallet",
    desc: "A step-by-step guide to securing your assets.",
    category: "Tutorial",
    time: "8 min read",
  },
  {
    title: "Understanding Ethereum L2s",
    desc: "Explore how Layer 2 solutions are scaling Ethereum.",
    category: "Technical",
    time: "12 min read",
  },
  {
    title: "Taxes and Crypto",
    desc: "What you need to know for the upcoming tax season.",
    category: "Guide",
    time: "10 min read",
  },
];

const LearnPage = () => {
  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6"
          >
            LEARNING REWARDS
            <ArrowRight className="w-4 h-4" />
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tighter">
            Knowledge is <span className="text-blue-600">Crypto Power.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover guides, practical tips, and market updates for beginners
            and experienced investors alike.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-8 mb-24">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div
                className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}
              >
                <cat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">
                {cat.title}
              </h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </section>

        <section className="bg-white rounded-[48px] p-12 lg:p-20 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50 -z-10 translate-x-1/4 skew-x-12 opacity-50"></div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
                Earn crypto while you learn about crypto.
              </h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Discover how specific cryptocurrencies work — and get a bit of
                each crypto to try out for yourself.
              </p>
              <button className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg active:scale-95">
                Start earning
              </button>
            </div>
            <div className="aspect-video bg-slate-100 rounded-[32px] flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-2xl">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform z-10">
                <Play className="w-8 h-8 text-blue-600 ml-1" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>
          </div>
        </section>

        <section className="mt-32">
          <h2 className="text-3xl font-black text-slate-900 mb-12">
            Latest Articles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {articles.map((art, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-slate-200 rounded-3xl mb-6 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100"></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black text-blue-600 uppercase tracking-widest">
                    {art.category} • {art.time}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    {art.title}
                  </h4>
                  <p className="text-slate-500 font-medium line-clamp-2">
                    {art.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LearnPage;
