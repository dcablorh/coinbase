import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#f4f7fa] pt-12 pb-12 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Column 1: Logo */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="16" cy="16" r="16" fill="#0052FF" />
              </svg>
            </Link>
          </div>

          {/* Column 2: Company & Learn */}
          <div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Affiliates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Investors
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Vendors
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Legal & privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Cookie policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Cookie preferences
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Digital Asset Disclosures
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Learn</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Explore
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Market statistics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Coinbase Bytes newsletter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Crypto basics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Tips & tutorials
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Crypto glossary
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Market updates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    What is Bitcoin?
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    What is crypto?
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    How to set up a crypto wallet?
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    How to send crypto?
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Taxes
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Individuals, Businesses, Institutions */}
          <div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Individuals</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Buy & sell
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Earn free crypto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Base App
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Coinbase One
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Debit Card
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Businesses</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Asset Listings
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Coinbase Business
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Payments
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Commerce
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Token Manager
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Institutions</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Prime
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Staking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Exchange
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    International Exchange
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Derivatives Exchange
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Verified Pools
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Developers */}
          <div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Developers</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Developer Platform
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Base
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Server Wallets
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Embedded Wallets
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Base Accounts (Smart Wallets)
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Onramp & Offramp
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    x402
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Trade API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Paymaster
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    OnchainKit
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Data API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Verifications
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Node
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    AgentKit
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Staking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Faucet
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Exchange API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    International Exchange API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Prime API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Derivatives API
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 5: Support, Asset prices, Stock prices */}
          <div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Help center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Contact us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Create account
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    ID verification
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Account information
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Payment methods
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Account access
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Supported crypto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div className="mb-8">
              <h4 className="font-bold text-slate-900 mb-4">Asset prices</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    Bitcoin price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Ethereum price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Solana price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    XRP price
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Stock prices</h4>
              <ul className="space-y-3 text-[#505D6B]">
                <li>
                  <a href="#" className="hover:underline">
                    NVIDIA price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Apple price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Microsoft price
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Amazon price
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-4 mt-8">
          {/* Social Icons */}
          <div className="flex gap-6 mb-2">
            {/* X icon */}
            <a href="#" className="text-slate-900 hover:text-blue-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn icon */}
            <a href="#" className="text-slate-900 hover:text-blue-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            {/* Instagram icon */}
            <a href="#" className="text-slate-900 hover:text-blue-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            {/* TikTok icon */}
            <a href="#" className="text-slate-900 hover:text-blue-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.04.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.31-1.92 1.57-4.6 2.21-6.97 1.65-2.67-.65-4.88-2.67-5.55-5.38-.63-2.58.07-5.51 1.95-7.42 1.94-1.99 4.97-2.64 7.55-1.78.02 1.34.01 2.68.03 4.02-1.3-.4-2.73-.24-3.91.43-1.23.7-2.02 2-2.13 3.41-.12 1.63.75 3.32 2.16 4.1 1.4.78 3.25.75 4.62-.06 1.4-.82 2.3-2.3 2.37-3.93.11-6.17.06-12.35.08-18.52h-.03z" />
              </svg>
            </a>
          </div>

          <div className="flex flex-col md:flex-row justify-between text-[#505D6B] mt-2 text-[11px]">
            <div>
              <span>© 2026 Coinbase</span> •{" "}
              <a href="#" className="hover:underline">
                Privacy
              </a>{" "}
              •{" "}
              <a href="#" className="hover:underline">
                Terms & Conditions
              </a>
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:underline mt-4 md:mt-0 font-bold">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M2 12h20"></path>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              <span>Global • English</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
