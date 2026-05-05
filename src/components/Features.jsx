import React from "react";
import { motion } from "framer-motion";
import feature1 from "../assets/images/coin2.avif";
import feature2 from "../assets/images/coin3.avif";
import feature3 from "../assets/images/coin4.avif";
import { Shield, Zap, Smartphone, Globe } from "lucide-react";

const FeatureItem = ({
  title,
  description,
  image,
  reversed,
  badgeText,
  buttonText,
  icon: Icon,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className={`grid lg:grid-cols-2 gap-16 items-center py-20 lg:py-32 ${reversed ? "lg:grid-flow-col-dense" : ""}`}
  >
    <div className={`${reversed ? "lg:col-start-2" : ""} space-y-6`}>
      {badgeText && (
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-5 h-5 text-blue-600" />}
          <span className="text-blue-600 font-black text-sm uppercase tracking-widest">
            {badgeText}
          </span>
        </div>
      )}
      <h2 className="text-4xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tighter">
        {title}
      </h2>
      <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
        {description}
      </p>
      {buttonText && (
        <button className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold hover:border-blue-600 hover:text-blue-600 transition-all active:scale-95 shadow-sm">
          {buttonText}
        </button>
      )}
    </div>
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`relative ${reversed ? "lg:col-start-1" : ""}`}
    >
      <div className="absolute -inset-4 bg-blue-50 rounded-[40px] -z-10 opacity-50 blur-xl"></div>
      <img
        src={image}
        alt={title}
        className="w-full h-auto rounded-[32px] shadow-2xl border-4 border-white"
      />
    </motion.div>
  </motion.div>
);

const Features = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <FeatureItem
        title="Powerful tools, designed for the advanced trader."
        description="Powerful trading platforms built to meet the needs of all traders—from the casual individual to the most sophisticated institution."
        image={feature1}
        badgeText="ADVANCED TRADING"
        buttonText="Start Trading "
        icon={Zap}
      />
      <FeatureItem
        title="Zero trading fees, more rewards."
        description="Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more."
        image={feature2}
        reversed
        badgeText="COINBASE ONE"
        buttonText="Claim free trial"
        icon={Globe}
      />
      <FeatureItem
        title="The world's most trusted way to buy crypto."
        description="Coinbase is the easiest place to buy and sell crypto. Our app makes it simple to trade, earn rewards, and grow your portfolio."
        image={feature3}
        badgeText="MOBILE APP"
        buttonText="Download App"
        icon={Smartphone}
      />
    </section>
  );
};

export default Features;
