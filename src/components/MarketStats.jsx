import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";

const Sparkline = ({ data, color, isUp }) => {
  const points = data
    .map((val, i) => `${(i * 100) / (data.length - 1)},${100 - val}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-8 overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

const coins = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "£83,745.02",
    change: "+2.24%",
    color: "#F7931A",
    sparkline: [20, 40, 35, 50, 45, 60, 55, 80],
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "£2,352.14",
    change: "+1.45%",
    color: "#627EEA",
    sparkline: [30, 25, 45, 40, 60, 50, 70, 65],
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "£142.84",
    change: "+5.62%",
    color: "#14F195",
    sparkline: [10, 30, 20, 50, 40, 80, 70, 95],
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: "£0.45",
    change: "-1.12%",
    color: "#0033AD",
    sparkline: [80, 70, 75, 50, 55, 30, 35, 20],
  },
  {
    name: "XRP",
    symbol: "XRP",
    price: "£0.42",
    change: "+0.54%",
    color: "#23292F",
    sparkline: [40, 45, 42, 48, 46, 52, 50, 55],
  },
];

const MarketStats = () => {
  return (
    <section className="bg-slate-50 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-6xl font-bold text-slate-800 mb-5 tracking-tight">
            Explore crypto like Bitcoin, Ethereum, and Dogecoin.
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-lg">
            Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
          </p>
          <button className="group flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg">
            View more assets
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-50 flex gap-6 overflow-x-auto scrollbar-hide">
            <span className="font-bold border-b-2 border-blue-600 text-blue-600 pb-2 cursor-pointer whitespace-nowrap">
              Tradable
            </span>
            <span className="text-slate-500 font-bold hover:text-slate-900 cursor-pointer transition-colors whitespace-nowrap">
              Top gainers
            </span>
            <span className="text-slate-500 font-bold hover:text-slate-900 cursor-pointer transition-colors whitespace-nowrap">
              New on Coinbase
            </span>
          </div>

          <div className="divide-y divide-slate-50">
            {coins.map((coin, index) => (
              <motion.div
                key={coin.symbol}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="p-5 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm"
                    style={{ backgroundColor: coin.color }}
                  >
                    {coin.symbol[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight">
                      {coin.name}
                    </h4>
                    <span className="text-sm text-slate-500 font-medium tracking-wider">
                      {coin.symbol}
                    </span>
                  </div>
                </div>

                <div className="hidden sm:block flex-1 text-center">
                  <Sparkline
                    data={coin.sparkline}
                    color={coin.change.startsWith("+") ? "#22c55e" : "#ef4444"}
                  />
                </div>

                <div className="text-right flex items-center gap-6">
                  <div>
                    <p className="font-bold text-slate-900">{coin.price}</p>
                    <p
                      className={`text-sm font-bold flex items-center justify-end gap-1 ${
                        coin.change.startsWith("+")
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {coin.change.startsWith("+") ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {coin.change}
                    </p>
                  </div>
                  <button className="hidden lg:block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-blue-700">
                    Trade
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketStats;
