import React from "react";
import { motion } from "framer-motion";
import imageOne from "../assets/images/image one.png";
import imageTwo from "../assets/images/imagetwo.png";
import imageThree from "../assets/images/image theree.png";
import { ArrowUpRight } from "lucide-react";

const BasicCard = ({ title, description, image, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white border border-slate-100 p-8 rounded-[32px] hover:shadow-2xl transition-all duration-500 cursor-pointer group h-full flex flex-col"
  >
    <div className="aspect-[16/10] bg-slate-50 rounded-2xl mb-8 overflow-hidden relative">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-5 h-5 text-blue-600" />
      </div>
    </div>
    <div className="flex-1">
      <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-600 text-base leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const Basics = () => {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tighter"
            >
              Learn crypto basics <br className="hidden lg:block" />
              <span className="text-slate-400">knowledge is power.</span>
            </motion.h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Discover guides, practical tips, and market updates for beginners
              and experienced investors alike.
            </p>
          </div>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all active:scale-95 shadow-lg whitespace-nowrap">
            Explore all guides
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <BasicCard
            title="Digital dollar: Global crypto economy"
            description="Explore the world of stablecoins and how they provide the stability of fiat currencies with the speed and efficiency of crypto."
            image={imageOne}
            delay={0.1}
          />
          <BasicCard
            title="Can crypto replace your bank account?"
            description="From high interest rates to worldwide access, see how crypto could change the future of personal finance."
            image={imageTwo}
            delay={0.2}
          />
          <BasicCard
            title="When is the best time to invest?"
            description="Learn about dollar-cost averaging and how it can help you build your crypto portfolio over time."
            image={imageThree}
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};

export default Basics;
