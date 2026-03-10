import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const assets = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$65,432.10",
    change: "+2.5%",
    cap: "$1.2T",
    volume: "$35B",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,456.78",
    change: "+1.2%",
    cap: "$415B",
    volume: "$12B",
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$145.67",
    change: "+5.8%",
    cap: "$65B",
    volume: "$4B",
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: "$0.45",
    change: "-0.8%",
    cap: "$16B",
    volume: "$400M",
  },
  {
    name: "XRP",
    symbol: "XRP",
    price: "$0.62",
    change: "+0.3%",
    cap: "$34B",
    volume: "$1.2B",
  },
  {
    name: "Polkadot",
    symbol: "DOT",
    price: "$7.23",
    change: "-2.1%",
    cap: "$10B",
    volume: "$200M",
  },
  {
    name: "Chainlink",
    symbol: "LINK",
    price: "$18.45",
    change: "+3.4%",
    cap: "$11B",
    volume: "$600M",
  },
  {
    name: "Avalanche",
    symbol: "AVAX",
    price: "$38.21",
    change: "+4.1%",
    cap: "$14B",
    volume: "$800M",
  },
];

const ExplorePage = () => {
  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12">
          <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Explore the <span className="text-blue-600">Crypto Market</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl">
            Track the latest prices, market cap, and trends of your favorite
            digital assets in real-time.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search assets..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-600 focus:outline-none transition-all font-medium"
            />
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-4 rounded-2xl border-2 border-slate-100 font-bold hover:bg-slate-50 transition-all">
              <Filter className="w-5 h-5" />
              Filters
            </button>
            <select className="px-6 py-4 rounded-2xl border-2 border-slate-100 font-bold hover:bg-slate-50 transition-all focus:outline-none">
              <option>Top Market Cap</option>
              <option>Top Gainers</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-left">
                <th className="pb-6 font-bold text-slate-400 uppercase text-xs tracking-widest">
                  Asset
                </th>
                <th className="pb-6 font-bold text-slate-400 uppercase text-xs tracking-widest">
                  Price
                </th>
                <th className="pb-6 font-bold text-slate-400 uppercase text-xs tracking-widest">
                  Change
                </th>
                <th className="pb-6 font-bold text-slate-400 uppercase text-xs tracking-widest hidden md:table-cell">
                  Market Cap
                </th>
                <th className="pb-6 font-bold text-slate-400 uppercase text-xs tracking-widest hidden lg:table-cell">
                  Volume (24h)
                </th>
                <th className="pb-6"></th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset, i) => (
                <motion.tr
                  key={asset.symbol}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-slate-50 transition-all cursor-pointer"
                >
                  <td className="py-6 border-b border-slate-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900 shadow-sm">
                        {asset.symbol[0]}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {asset.name}
                        </div>
                        <div className="text-sm font-medium text-slate-500 uppercase">
                          {asset.symbol}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 border-b border-slate-50 font-bold text-slate-900">
                    {asset.price}
                  </td>
                  <td className="py-6 border-b border-slate-50">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${asset.change.startsWith("+") ? "text-green-600" : "text-red-500"}`}
                    >
                      {asset.change.startsWith("+") ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {asset.change}
                    </span>
                  </td>
                  <td className="py-6 border-b border-slate-50 text-slate-600 font-medium hidden md:table-cell">
                    {asset.cap}
                  </td>
                  <td className="py-6 border-b border-slate-50 text-slate-600 font-medium hidden lg:table-cell">
                    {asset.volume}
                  </td>
                  <td className="py-6 border-b border-slate-50 text-right">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg active:scale-95">
                      Buy
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
