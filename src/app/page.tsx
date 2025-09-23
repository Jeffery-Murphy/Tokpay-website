"use client";
import React from "react";
import {
  CircleArrowOutUpRight,
  BarChart3,
  Shield,
  Users,
  Earth,
  Star,
  TrendingUp,
  Database,
  Network,
  CircleDollarSignIcon,
  WalletMinimal,
  Blend,
  Award,
  ChartNoAxesCombined,
  Lock,
  ArrowDownToLine,
  ArrowUpFromLine,
  Zap,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import SvgSqaureBoxes from "@/components/svg-sqaure-boxes";
import Footer from "@/components/footer";

const Home = () => {
  const router = useRouter();


  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Global Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-lime-500/30 via-green-500/20 to-transparent opacity-50 pointer-events-none"></div>
      {/* Navigation */}
      <Header />

      {/* Hero Section - Split Layout */}
      <section className="relative min-h-screen flex items-center pt-20">
        <SvgSqaureBoxes />
        {/* Background Gradient */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-lime-500/30 via-green-500/20 to-transparent opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Left Side - Content (span 2 columns on lg and up) */}
            <div className="lg:col-span-2">
              <h1 className="text-5xl uppercase lg:text-6xl font-bold mb-8 leading-tight">
                One Platform
                <br />
                <span className="text-lime-400">
                  for Every Digital Asset Transaction.
                </span>
              </h1>
              <p className="text-lg text-gray-300 mb-4 leading-relaxed">
                Seamlessly send money worldwide, grow your savings with T-Bills, and manage your fiat in one powerful TokPay wallet that brings modern finance together.
              </p>
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">Control your money with ease transfer funds globally, invest in T-Bills, and manage everyday fiat balances in one secure, all-in-one TokPay wallet.</p>
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <button className="bg-lime-400 flex flex-row font-normal cursor-pointer text-black px-5 py-[10px] rounded-full hover:bg-lime-300 transition-all duration-300 hover:shadow-lime-400/30">
                  <span className="mr-2 font-normal">Get Started</span>
                  <CircleArrowOutUpRight size={20} />
                </button>
                <button className="bg-white flex items-center font-normal cursor-pointer  text-black px-5 py-[10px] rounded-full hover:bg-lime-300 transition-all duration-300 hover:shadow-lime-400/30">
                  <span className="mr-2 font-normal">Our Story</span>
                  <CircleArrowOutUpRight size={20} />
                </button>
              </div>
            </div>

            {/* Right Side - 3D Crypto Icon */}
            <div className="relative flex justify-center">
              <div className="relative w-96 h-96">
                {/* Main Bitcoin Symbol */}
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/30 to-green-400/30 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute inset-8 border-4 border-lime-400/40 rounded-full bg-gray-900/50 flex items-center justify-center">
                  <CircleDollarSignIcon className="w-44 h-44 text-lime-400" />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-18 h-18 bg-lime-400/20 rounded-full flex items-center justify-center animate-bounce delay-300">
                  <ChartNoAxesCombined className="w-8 h-8 text-lime-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-green-400/20 rounded-full flex items-center justify-center animate-bounce delay-700">
                  <WalletMinimal className="w-16 h-16 text-green-400" />
                </div>
                <div className="absolute top-1/4 -left-8 w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center animate-bounce delay-500">
                  <Blend className="w-6 h-6 text-blue-400" />
                </div>

                {/* Orbiting Rings */}
                <div className="absolute inset-0 border-2 border-lime-400/20 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-12 border border-green-400/20 rounded-full animate-spin-reverse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl lg:text-6xl uppercase font-bold mb-8 leading-tight">
                What is TokPay’s
                <br />
                Mission?
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                TokPay is a blockchain-driven financial technology company
                delivering secure cross-border payments, digital wallet
                services, on-/off-ramp solutions, and
                Treasury-bill investment opportunities. Our goal is to give
                individuals and businesses a private, compliant, and truly
                global way to move and grow money.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-lime-400 rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">
                      Privacy & Security
                    </h4>
                    <p className="text-gray-400">
                      Advanced encryption, strict access controls, and
                      industry-leading safeguards protect every transaction and
                      piece of personal data.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-lime-400 rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">
                      Regulatory Compliance
                    </h4>
                    <p className="text-gray-400">
                      Built to meet global AML, KYC, and financial-reporting
                      standards while enabling seamless digital assets and fiat
                      operations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-lime-400 rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">
                      Borderless Finance
                    </h4>
                    <p className="text-gray-400">
                      Fast, low-cost cross-border payments and investment
                      options accessible anywhere you do business.
                    </p>
                  </div>
                </div>
              </div>

              <button className="bg-lime-400 text-black px-5 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-all duration-300">
                Learn More
              </button>
            </div>

            <div className="relative flex justify-center">
              {/* 3D Sphere Effect */}
              <div className="relative w-96 h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/30 to-green-400/30 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute inset-4 border border-gray-600 rounded-full bg-gray-900/50 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-lime-400/20 to-transparent border border-lime-400/30 flex items-center justify-center">
                    <Earth className="w-28 h-28 text-lime-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crypto ETPs Section */}
      <section className="py-32 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl uppercase lg:text-6xl font-bold mb-6">
              Solutions
              <br />
              <span className="text-lime-400">Borderless Digital Finance</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-4xl mx-auto">
              Explore TokPay’s suite of blockchain-powered services—built for
        individuals, businesses, and institutions who need fast, secure,
        and compliant access to global digital assets.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* CoinShares Physical ETPs */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-gray-600 transition-all duration-300">
              <div className="mb-6">
                <BarChart3 className="w-12 h-12 text-gray-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Cross-Border
                  <br />
                  Payments
                </h3>
                <p className="text-gray-400 leading-relaxed">
                   Transfer money globally in minutes using blockchain rails.
            Low fees, real-time tracking, and enterprise-grade security
            bring frictionless international payments to everyone.
                </p>
              </div>
              {/* Chart visualization */}
              <div className="flex items-end space-x-2 h-16">
                {[40, 60, 30, 80, 50, 70, 45, 85, 55].map((height, i) => (
                  <div
                    key={i}
                    className="bg-gray-600 flex-1 opacity-60"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </div>

            {/* CoinShares XBT Provider */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-gray-600 transition-all duration-300">
              <div className="mb-6">
                <TrendingUp className="w-12 h-12 text-gray-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Multi-Asset
                  <br />
                  Digital Wallet
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Securely store, send, and receive crypto and fiat in a single
            TokPay wallet. Biometric login, on-ramp/off-ramp, and instant
            conversions make managing assets simple.
                </p>
              </div>
              {/* Line chart visualization */}
              <div className="h-16 flex items-center">
                <svg className="w-full h-full" viewBox="0 0 200 60">
                  <polyline
                    fill="none"
                    stroke="#6B7280"
                    strokeWidth="2"
                    points="0,40 25,30 50,35 75,20 100,25 125,15 150,10 175,5 200,8"
                  />
                </svg>
              </div>
            </div>

            {/* Valkyrie Funds - Highlighted */}
            <div className="bg-lime-400/10 border border-lime-400/30 rounded-2xl p-8 shadow-lg shadow-lime-400/20">
              <div className="mb-6">
                <Database className="w-12 h-12 text-lime-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">
            Tokenized
            <br />
            Investments
          </h3>
                <p className="text-gray-300 leading-relaxed">
                  Earn yield through tokenized Treasury-bill investments and
            diversified crypto products, all accessible through the TokPay
            platform with full regulatory compliance.
                </p>
              </div>
              {/* Bar chart with lime accent */}
              <div className="flex items-end space-x-2 h-16">
                {[60, 80, 45, 90, 70, 85, 55, 95, 75].map((height, i) => (
                  <div
                    key={i}
                    className="bg-lime-400 flex-1"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
<section className="py-32">
  <div className="max-w-7xl mx-auto px-6">
    {/* Headline & Subheadline */}
    <div className="text-center mb-16">
      <h2 className="text-5xl uppercase lg:text-6xl font-bold mb-6">
        Global Fiat Services
      </h2>
      <p className="text-gray-400 text-xl max-w-4xl mx-auto">
        TokPay connects individuals and businesses to a fully compliant,
        enterprise-grade fiat infrastructure. From instant on-/off-ramp
        transfers to cross-border payments and treasury solutions, we
        deliver secure, future-ready access to the global financial system.
      </p>
    </div>

    {/* Core Offerings */}
    <div className="grid lg:grid-cols-3 gap-8 mb-16">
      {/* Cross-Border Payments */}
      <div className="group">
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 mb-8 hover:border-gray-600 transition-all duration-300">
          <Shield className="w-12 h-12 text-gray-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Cross-Border Payments
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Move money globally in real time with competitive FX rates
            and professional risk controls.
          </p>
          <ul className="text-gray-400 space-y-2 text-sm mb-6">
            <li>• 24/7 global settlement</li>
            <li>• Multi-currency support</li>
            <li>• Low-cost transfers</li>
            <li>• Transparent pricing</li>
          </ul>
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 bg-gray-700 transform rotate-12 rounded opacity-60"></div>
            <div className="absolute inset-1 bg-gray-600 transform -rotate-6 rounded opacity-80"></div>
            <div className="absolute inset-2 bg-gray-500 rounded"></div>
          </div>
        </div>
      </div>

      {/* Treasury & Investments */}
      <div className="group">
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 mb-8 hover:border-gray-600 transition-all duration-300">
          <Users className="w-12 h-12 text-gray-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Treasury &amp; Investments
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Strategic cash-management solutions and access to T-Bill
            investments for institutions and individuals.
          </p>
          <ul className="text-gray-400 space-y-2 text-sm mb-6">
            <li>• Short-term government securities</li>
            <li>• Liquidity optimization</li>
            <li>• Expert advisory services</li>
            <li>• Long-term value creation</li>
          </ul>
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-gray-600 rounded"></div>
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-12 h-6 bg-gray-500 rounded"></div>
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-8 h-4 bg-gray-400 rounded"></div>
          </div>
        </div>
      </div>

      {/* On-/Off-Ramp Infrastructure */}
      <div className="group">
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 mb-8 hover:border-gray-600 transition-all duration-300">
          <Earth className="w-12 h-12 text-gray-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">
            On-/Off-Ramp Infrastructure
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Seamless conversion between local currencies and digital
            platforms, built for regulatory clarity and worldwide reach.
          </p>
          <ul className="text-gray-400 space-y-2 text-sm mb-6">
            <li>• Bank-grade settlement rails</li>
            <li>• Instant fiat deposits & withdrawals</li>
            <li>• Compliance-first architecture</li>
            <li>• Global coverage</li>
          </ul>
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 bg-gray-600 clip-path-triangle"></div>
            <div className="absolute inset-2 bg-gray-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

    {/* Additional Services */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Global On-Ramp */}
  <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
    <ArrowDownToLine className="w-8 h-8 text-lime-400 mx-auto mb-4" />
    <h4 className="text-white font-semibold mb-2">Global On-Ramp</h4>
    <p className="text-gray-400 text-sm">
      Instantly fund your account in local currencies with
      competitive FX rates and secure banking rails.
    </p>
  </div>

  {/* Global Off-Ramp */}
  <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
    <ArrowUpFromLine className="w-8 h-8 text-lime-400 mx-auto mb-4" />
    <h4 className="text-white font-semibold mb-2">Global Off-Ramp</h4>
    <p className="text-gray-400 text-sm">
      Withdraw funds to mobile money or bank accounts worldwide with fast,
      transparent settlement.
    </p>
  </div>

  {/* Treasury & Insights */}
  <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
    <BarChart3 className="w-8 h-8 text-lime-400 mx-auto mb-4" />
    <h4 className="text-white font-semibold mb-2">Treasury Insights</h4>
    <p className="text-gray-400 text-sm">
      Real-time analytics and cash-flow reporting to optimize
      liquidity and investment decisions.
    </p>
  </div>

  {/* Compliance & Security */}
  <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
    <ShieldCheck className="w-8 h-8 text-lime-400 mx-auto mb-4" />
    <h4 className="text-white font-semibold mb-2">Compliance & Security</h4>
    <p className="text-gray-400 text-sm">
      Bank-grade safeguards with full AML/KYC adherence and
      regulatory oversight.
    </p>
  </div>
</div>

  </div>
</section>


      {/* Trusted Today and Tomorrow */}
      <section className="py-32 bg-gray-950">
  <div className="max-w-7xl mx-auto px-6">
    {/* Headline & Subheadline */}
    <div className="text-center mb-16">
      <h2 className="text-5xl lg:text-6xl uppercase font-bold mb-6">
        Security. Speed. <br />
        <span className="text-lime-400">Confidence at Scale</span>
      </h2>
      <p className="text-gray-400 text-xl max-w-4xl mx-auto">
        TokPay is built for the next era of global payments and digital assets.
        From bank-grade infrastructure to regulatory compliance,
        we give individuals and institutions a platform they can trust—
        today and for the future of decentralized finance.
      </p>
    </div>

    {/* Key Metrics */}
    <div className="grid lg:grid-cols-3 gap-8 mb-16">
      {/* Enterprise-Grade Security */}
      <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-white mb-4">
          Enterprise-Grade Security
        </h3>
        <div className="flex space-x-1 mb-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-5 h-5 text-lime-400 fill-current" />
          ))}
        </div>
        <p className="text-gray-400 mb-6">
          Multi-layer encryption, 24/7 monitoring, and
          blockchain-native safeguards keep every transaction protected.
        </p>
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Platform Uptime</span>
            <span className="text-lime-400">99.98%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Average Incident Response</span>
            <span className="text-lime-400">&lt; 2 min</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Supported Blockchains</span>
            <span className="text-lime-400">15+</span>
          </div>
        </div>
        <div className="relative h-16">
          <Network className="w-full h-full text-gray-600" />
        </div>
      </div>

      {/* Instant Cross-Border Execution */}
      <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-white mb-4">
          Instant Cross-Border Execution
        </h3>
        <div className="mb-6">
          <div className="text-2xl font-bold text-lime-400">99.9%</div>
          <div className="text-gray-400 text-sm">Transaction Success Rate</div>
        </div>
        <p className="text-gray-400 mb-6">
          TokPay connects to global liquidity venues for
          real-time settlement and near-zero latency transfers.
        </p>
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Average Settlement</span>
            <span className="text-lime-400">&lt; 50 ms</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Active Corridors</span>
            <span className="text-lime-400">25+</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Daily Transactions</span>
            <span className="text-lime-400">100K+</span>
          </div>
        </div>
        <div className="flex items-end space-x-1 h-16">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="bg-lime-400 w-2 animate-pulse"
              style={{
                height: `${30 + Math.sin(i * 0.5) * 30}%`,
                animationDelay: `${i * 100}ms`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Deep Global Liquidity */}
      <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
  <h3 className="text-xl font-bold text-white mb-4">
    Fiat On-Ramp & Off-Ramp
  </h3>

  <div className="mb-6">
    <div className="text-2xl font-bold text-lime-400">$1k+</div>
    <div className="text-gray-400 text-sm">Monthly Fiat Transactions</div>
  </div>

  <p className="text-gray-400 mb-6">
    Instantly move between local currencies and digital assets with secure
    global on-ramp and off-ramp services.
  </p>

  <div className="space-y-3 mb-6">
    <div className="flex justify-between text-sm">
      <span className="text-gray-400">Supported Currencies</span>
      <span className="text-lime-400">+</span>
    </div>
    <div className="flex justify-between text-sm">
      <span className="text-gray-400">Average Settlement</span>
      <span className="text-lime-400">&lt; 5 min</span>
    </div>
    <div className="flex justify-between text-sm">
      <span className="text-gray-400">Global Coverage</span>
      <span className="text-lime-400">Worldwide</span>
    </div>
  </div>

  <div className="relative h-16 overflow-hidden rounded">
    <div className="absolute inset-0 bg-gradient-to-r from-lime-400/30 via-lime-400/10 to-transparent animate-pulse"></div>
    <div className="absolute inset-0 flex items-center justify-center">
      <TrendingUp className="w-8 h-8 text-lime-400" />
    </div>
  </div>
</div>

    </div>

    {/* Call to Action */}
    <div className="text-center">
      <button className="bg-lime-400 text-black px-5 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-all duration-300">
        Learn More
      </button>
    </div>
  </div>
</section>



      {/* Financial Metrics */}
{/* <section className="py-32 bg-black">
  <div className="max-w-7xl mx-auto px-6">
    Headline & Intro
    <div className="text-center mb-16">
      <h2 className="text-5xl uppercase lg:text-6xl font-bold mb-6">
        The Future of
        <br />
        <span className="text-lime-400">Global Payments</span>
      </h2>
      <p className="text-gray-400 text-xl max-w-4xl mx-auto">
        Real-time numbers that showcase our mission to make
        cross-border money movement, T-Bill investing, and
        fiat on/off-ramp services fast, secure, and accessible to everyone.
      </p>
    </div>

    Stats Cards
    <div className="grid md:grid-cols-3 gap-6 mb-16">
      Cross-Border Volume
      <div className="bg-lime-400/10 border border-lime-400/30 rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
        <div className="text-4xl font-bold text-lime-400 mb-2">$500M+</div>
        <div className="text-gray-300 font-medium mb-2">Processed</div>
        <div className="text-gray-400 text-sm mb-4">
          Total cross-border fiat transfer volume
        </div>
        <div className="text-lime-400 text-lg font-semibold mt-4">
          Seamless global payouts
        </div>
      </div>

      Investments Managed
      <div className="bg-blue-400/10 border border-blue-400/30 rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
        <div className="text-4xl font-bold text-blue-400 mb-2">€180M</div>
        <div className="text-gray-300 font-medium mb-2">Assets Under Management</div>
        <div className="text-gray-400 text-sm mb-4">
          Government T-Bills & treasury products
        </div>
        <div className="text-blue-400 text-lg font-semibold mt-4">
          Growing every quarter
        </div>
      </div>

      On/Off-Ramp Transactions
      <div className="bg-purple-400/10 border border-purple-400/30 rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
        <div className="text-4xl font-bold text-purple-400 mb-2">1M+</div>
        <div className="text-gray-300 font-medium mb-2">On/Off-Ramp Transfers</div>
        <div className="text-gray-400 text-sm mb-4">
          Instant deposits and withdrawals to bank accounts worldwide
        </div>
        <div className="text-purple-400 text-lg font-semibold mt-4">
          Reliable & secure
        </div>
      </div>
    </div>

    CTA
    <div className="text-center">
      <button className="bg-lime-400 text-black px-5 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-all duration-300">
        Explore Our Metrics
      </button>
    </div>
  </div>
</section> */}



      {/* Contact Section */}
      {/* Contact Section */}
<section className="py-32 bg-gray-950">
  <div className="max-w-7xl mx-auto px-6">
    {/* Headline */}
    <h2 className="text-5xl uppercase text-center lg:text-6xl font-bold mb-6">
      Stay Connected with
      <br />
      <span className="text-lime-400">TokPay</span>
    </h2>

    {/* Newsletter Subscribe */}
    <p className="text-gray-400 text-center mb-6 text-lg">
        Join our newsletter to receive the latest Tokpay updates and market insights.
      </p>
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
    >
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full sm:w-80 px-5 py-[10px] rounded-[4px] bg-gray-900 text-gray-200 placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-lime-400"
        required
      />
      <button
        type="submit"
        className="bg-lime-400 text-black px-6 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-all duration-300"
      >
        Subscribe
      </button>
    </form>

    {/* Contact CTA */}
    <div className="flex justify-center">
      <button className="bg-lime-400 mx-auto text-black px-6 py-[10px] rounded-full font-medium hover:bg-lime-300 transition-all duration-300 mb-20">
        Contact Us
      </button>
    </div>

    {/* ---------- Footer ---------- */}
    <section className="-mb-32">
    <Footer />
    </section>
  </div>
</section>


      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        .animate-spin-reverse {
          animation: spin-reverse 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
