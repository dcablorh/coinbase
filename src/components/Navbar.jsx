import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DefaultIcon = () => (
  <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#64748b"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"></circle>
    </svg>
  </div>
);

const navItems = [
  { label: "Cryptocurrencies", path: "/explore" },
  {
    label: "Individuals",
    path: "/individuals",
    menu: {
      columns: [
        {
          items: [
            { title: "Buy and sell", desc: "Buy, sell, and use crypto" },
            {
              title: "Base App",
              desc: "Post, earn, trade, and chat, all in one place",
            },
            { title: "Coinbase One", desc: "Get zero trading fees and more" },
            {
              title: "Private Client",
              desc: "For trusts, family offices, UHNWIs",
            },
            { title: "Onchain", desc: "Dive into the world of onchain apps" },
            { title: "Learn", desc: "Crypto tips and guides" },
          ],
        },
        {
          items: [
            { title: "Advanced", desc: "Professional grade trading tools" },
            { title: "Earn", desc: "Stake your crypto and earn rewards" },
            {
              title: "Coinbase Wealth",
              desc: "Institutional-grade services for UHNW",
            },
            { title: "Credit Card", desc: "Earn up to 4% bitcoin back" },
            { title: "Debit Card", desc: "Spend crypto, get crypto back" },
          ],
        },
      ],
      promo: {
        title: "System Update 2025",
        subtitle: "The next chapter of Coinbase. Live on X 12/17.",
        linkText: "Learn more",
        image: "/images/navigation-upsell.png",
      },
    },
  },
  {
    label: "Businesses",
    path: "/businesses",
    menu: {
      columns: [
        {
          items: [
            {
              title: "Business",
              desc: "Crypto trading and payments for startups and SMBs",
            },
            { title: "Asset Listings", desc: "List your asset on Coinbase" },
          ],
        },
        {
          items: [
            {
              title: "Payments",
              desc: "The stablecoin payments stack for commerce platforms",
            },
            {
              title: "Token Manager",
              desc: "The platform for token distributions, vesting, and lockups",
            },
          ],
        },
      ],
      promo: {
        title: "Commerce Payments Protocol",
        subtitle: "A new standard for onchain payments.",
        linkText: "Go to Payments",
        image: "/images/onchain_payment_protocol.png",
      },
    },
  },
  {
    label: "Institutions",
    path: "/businesses",
    menu: {
      columns: [
        {
          header: "Prime >",
          items: [
            {
              title: "Trading and Financing",
              desc: "Professional prime brokerage services",
            },
            {
              title: "Custody",
              desc: "Securely store all your digital assets",
            },
            { title: "Staking", desc: "Explore staking across our products" },
            {
              title: "Onchain Wallet",
              desc: "Institutional-grade wallet to get onchain",
            },
          ],
        },
        {
          header: "Markets",
          items: [
            {
              title: "Exchange",
              desc: "Spot markets for high-frequency trading",
            },
            {
              title: "International Exchange",
              desc: "Access perpetual futures markets",
            },
            {
              title: "Derivatives Exchange",
              desc: "Trade an accessible futures market",
            },
            {
              title: "Verified Pools",
              desc: "Transparent, verified liquidity pools",
            },
          ],
        },
      ],
      promo: {
        title: "Our clients",
        subtitle: "Trusted by institutions and government.",
        linkText: "Learn more",
        image: "/images/institutions_upsell.png",
      },
    },
  },
  {
    label: "Developers",
    path: "/developers",
    menu: {
      columns: [
        {
          header: "Coinbase Developer Platform >",
          items: [
            {
              title: "Payments",
              desc: "Fast and global stablecoin payments with a single integration",
            },
            {
              title: "Trading",
              desc: "Launch crypto trading and custody for your users",
            },
            {
              title: "Wallets",
              desc: "Deploy customizable and scalable wallets for your business",
            },
            {
              title: "Stablecoins",
              desc: "Access USDC and Coinbase Custom Stablecoins",
            },
          ],
        },
        {
          header: "Solutions for any company",
          items: [
            {
              title: "Banks & Brokerages",
              desc: "Secure, regulated offerings for retail, private banking, & institutional clients",
            },
            {
              title: "Payment Firms",
              desc: "Near-instant, low-cost, global payment rails for modern providers",
            },
            {
              title: "Startups",
              desc: "Launch your business with the world's leader in crypto",
            },
          ],
        },
      ],
      promo: {
        title: "World class crypto infrastructure.",
        subtitle: "Discover Coinbase's complete crypto-as-a-service platform.",
        linkText: "Learn more",
        image: "/images/developers_upsell_cdxv2_2.jpg",
      },
    },
  },
  {
    label: "Company",
    path: "/company",
    menu: {
      columns: [
        {
          items: [
            { title: "About", desc: "Powering the crypto economy" },
            { title: "Affiliates", desc: "Help introduce the world to crypto" },
            { title: "Blog", desc: "Read the latest from Coinbase" },
          ],
        },
        {
          items: [
            { title: "Careers", desc: "Work with us" },
            { title: "Support", desc: "Find answers to your questions" },
            { title: "Security", desc: "The most trusted & secure" },
          ],
        },
      ],
      promo: {
        title: "Learn all about Coinbase:",
        subtitle: "We're building the open financial system.",
        linkText: "Create your account",
        image: "/images/company_upsell.png",
      },
    },
  },
];

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="relative" onMouseLeave={() => setActiveMenu(null)}>
      <nav className="bg-white py-4 relative z-50">
        <div className="mx-auto px-6 lg:px-12 flex items-center justify-between font-sans">
          <div className="flex items-center gap-10">
            {/* Logo */}
            <Link to="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="16" cy="16" r="16" fill="#0052FF" />
                  <path
                    d="M16 10C12.6863 10 10 12.6863 10 16C10 19.3137 12.6863 22 16 22V24C11.5817 24 8 20.4183 8 16C8 11.5817 11.5817 8 16 8V10ZM22 16C22 12.6863 19.3137 10 16 10V8C20.4183 8 24 11.5817 24 16C24 20.4183 20.4183 24 16 24V22C19.3137 22 22 19.3137 22 16Z"
                    fill="white"
                  />
                  <path
                    d="M16 12C13.7909 12 12 13.7909 12 16C12 18.2091 13.7909 20 16 20V18C14.8954 18 14 17.1046 14 16C14 14.8954 14.8954 14 16 14V12ZM20 16C20 13.7909 18.2091 12 16 12V14C17.1046 14 18 14.8954 18 16C18 17.1046 17.1046 18 16 18V20C18.2091 20 20 18.2091 20 16Z"
                    fill="white"
                  />
                  <circle cx="16" cy="16" r="16" fill="#0052FF" />
                  <path
                    d="M21.2 11.96H17.48C17.44 10.36 16.12 9.04 14.52 9.04H14.48C12.72 9.04 11.36 10.4 11.36 12.16V19.84C11.36 21.6 12.72 22.96 14.48 22.96H14.52C16.12 22.96 17.44 21.64 17.48 20.04H21.2v0.04c-0.12 3.6-3.08 6.48-6.68 6.48H14.48C10.6 26.56 7.4 23.36 7.4 19.48V12.52C7.4 8.64 10.6 5.44 14.48 5.44H14.52c3.6 0 6.56 2.88 6.68 6.48v0.04z"
                    fill="white"
                  />
                </svg>
              </div>
            </Link>

            {/* Desktop Nav Items */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group h-full py-4 text-[15px]"
                  onMouseEnter={() => setActiveMenu(item.label)}
                >
                  <Link to={item.path}>
                    <button className="flex items-center px-4 py-2 font-bold text-slate-900 hover:text-[#0052FF] transition-colors">
                      {item.label}
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <button className="text-slate-900 hover:text-blue-600 p-2 transition-colors">
                <Search className="w-[18px] h-[18px]" />
              </button>
              <button className="text-slate-900 hover:text-blue-600 p-2 transition-colors">
                <Globe className="w-[18px] h-[18px]" />
              </button>

              <div className="w-[1px] h-6 bg-slate-200 mx-1"></div>

              <Link to="/signin">
                <button className="text-[14px] font-bold text-slate-900 hover:text-blue-600 transition-colors px-4">
                  Sign in
                </button>
              </Link>
              <Link to="/signup">
                <button className="bg-[#0052ff] text-white px-5 py-2.5 rounded-[100px] text-[14px] font-bold hover:bg-blue-700 transition-all hover:shadow-lg active:scale-95">
                  Sign up
                </button>
              </Link>
            </div>

            <button
              className="lg:hidden p-2 text-slate-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mega Menus Overlay */}
      <AnimatePresence>
        {activeMenu && navItems.find((n) => n.label === activeMenu)?.menu && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl z-40 overflow-hidden"
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="mx-auto px-6 lg:px-12 py-10 max-w-[1400px]">
              <div className="flex gap-12">
                {/* Columns section */}
                <div className="flex-1 flex gap-12">
                  {navItems
                    .find((n) => n.label === activeMenu)
                    .menu.columns.map((col, idx) => (
                      <div key={idx} className="flex-1 max-w-[320px]">
                        {col.header && (
                          <div className="text-[13px] font-bold text-slate-900 mb-6 cursor-pointer hover:underline">
                            {col.header}
                          </div>
                        )}
                        <div className="flex flex-col gap-6">
                          {col.items.map((item, idxx) => (
                            <Link
                              to={
                                navItems.find((n) => n.label === activeMenu)
                                  .path
                              }
                              key={idxx}
                            >
                              <div className="flex items-start gap-4 group cursor-pointer">
                                <DefaultIcon />
                                <div>
                                  <div className="text-[14px] font-bold text-slate-900 group-hover:text-[#0052FF] transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-[13px] text-[#505D6B] leading-snug mt-0.5">
                                    {item.desc}
                                  </div>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>

                {/* Promo section */}
                <div className="w-[420px] border-l border-slate-100 pl-12 flex items-start gap-6">
                  {/* Promo Image placeholder block */}
                  {navItems.find((n) => n.label === activeMenu).menu.promo
                    .image ? (
                    <div className="w-[120px] h-[120px] bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 flex items-center justify-center">
                      <img
                        src={
                          navItems.find((n) => n.label === activeMenu).menu
                            .promo.image
                        }
                        alt="promo"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-[120px] h-[120px] bg-[#0052FF] rounded-xl flex items-center justify-center relative overflow-hidden flex-shrink-0">
                      <span className="text-white text-5xl font-black relative z-10 tracking-tighter">
                        C
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-[18px] font-bold text-slate-900 mb-2 leading-snug">
                      {
                        navItems.find((n) => n.label === activeMenu).menu.promo
                          .title
                      }
                    </h3>
                    <p className="text-[14px] text-[#505D6B] mb-4 leading-snug">
                      {
                        navItems.find((n) => n.label === activeMenu).menu.promo
                          .subtitle
                      }
                    </p>
                    <button className="text-[14px] font-bold text-slate-900 hover:text-[#0052FF] transition-all">
                      {
                        navItems.find((n) => n.label === activeMenu).menu.promo
                          .linkText
                      }
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeMenu && navItems.find((n) => n.label === activeMenu)?.menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 top-[80px] bg-slate-900/20 z-30"
            onMouseEnter={() => setActiveMenu(null)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white overflow-hidden p-6 absolute top-full left-0 right-0 z-50 border-t border-slate-100"
          >
            <div className="flex flex-col gap-6 font-sans">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    to={item.path}
                    className="font-bold text-[18px] mb-4 block hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                  {item.menu && (
                    <div className="grid grid-cols-1 gap-4 pl-4 border-l-2 border-slate-50">
                      {item.menu.columns.map((col, cidx) => (
                        <div key={cidx} className="flex flex-col gap-4">
                          {col.items.map((child, idxx) => (
                            <Link
                              key={idxx}
                              to={item.path}
                              className="text-slate-600 font-medium text-[15px] hover:text-blue-600"
                            >
                              {child.title}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <hr className="border-slate-100 mt-4" />
              <div className="flex flex-col gap-3 mt-4">
                <Link to="/signin" className="w-full">
                  <button className="w-full py-4 font-bold text-center text-slate-900 hover:bg-slate-50 rounded-xl">
                    Sign in
                  </button>
                </Link>
                <Link to="/signup" className="w-full">
                  <button className="w-full bg-[#0052ff] text-white py-4 rounded-xl font-bold">
                    Sign up
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
