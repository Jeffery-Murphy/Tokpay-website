"use client"

import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, Shield, FileText, Users, CreditCard, Gavel, 
  AlertTriangle, Lock, Globe, Mail, Phone, MapPin, ExternalLink,
  Scale, UserCheck, DollarSign, BookOpen, Ban, RefreshCw
} from 'lucide-react';
import Header from '@/components/header';
import SvgSqaureBoxes from '@/components/svg-sqaure-boxes';
import Footer from '@/components/footer';

const TermsConditions = () => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]');
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section:any) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('data-section');

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId:any) => {
    const element = document.querySelector(`[data-section="${sectionId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tableOfContents = [
    { id: 'acceptance', title: '1. Acceptance of Terms', icon: FileText },
    { id: 'definitions', title: '2. Definitions', icon: BookOpen },
    { id: 'eligibility', title: '3. Eligibility Requirements', icon: UserCheck },
    { id: 'account-responsibilities', title: '4. Account Responsibilities', icon: Users },
    { id: 'service-usage', title: '5. Use of Services', icon: Shield },
    { id: 'financial-transactions', title: '6. Financial Transactions', icon: CreditCard },
    { id: 'fees-charges', title: '7. Fees and Charges', icon: DollarSign },
    { id: 'prohibited-activities', title: '8. Prohibited Activities', icon: Ban },
    { id: 'kyc-compliance', title: '9. KYC and Compliance', icon: Scale },
    { id: 'intellectual-property', title: '10. Intellectual Property', icon: Lock },
    { id: 'privacy-data', title: '11. Privacy and Data Protection', icon: Shield },
    { id: 'disclaimers', title: '12. Disclaimers and Warranties', icon: AlertTriangle },
    { id: 'limitation-liability', title: '13. Limitation of Liability', icon: Scale },
    { id: 'indemnification', title: '14. Indemnification', icon: Shield },
    { id: 'suspension-termination', title: '15. Suspension and Termination', icon: Ban },
    { id: 'dispute-resolution', title: '16. Dispute Resolution', icon: Gavel },
    { id: 'governing-law', title: '17. Governing Law', icon: Globe },
    { id: 'changes-terms', title: '18. Changes to Terms', icon: RefreshCw },
    { id: 'contact-information', title: '19. Contact Information', icon: Phone }
  ];

  const TOCItem = ({ item, isActive, onClick }:any) => {
    const IconComponent = item.icon;
    return (
      <button
        onClick={onClick}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
          isActive 
            ? 'bg-lime-400/20 border border-lime-400/30 text-lime-400' 
            : 'hover:bg-gray-800/50 text-gray-300 hover:text-white border border-transparent'
        }`}
      >
        <IconComponent className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm font-medium">{item.title}</span>
        <ChevronRight className={`w-4 h-4 ml-auto transition-transform ${isActive ? 'rotate-90' : ''}`} />
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Global Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-lime-500/30 via-green-500/20 to-transparent opacity-50 pointer-events-none"></div>

      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center pt-20">
        <SvgSqaureBoxes />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-lime-500/30 via-green-500/20 to-transparent opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <h1 className="text-5xl uppercase lg:text-6xl font-bold mb-6 leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Understanding your rights and responsibilities when using TokPay's blockchain-based financial services and platform.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Table of Contents - Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-2">
              <h2 className="text-xl font-bold text-lime-400 mb-6 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Table of Contents
              </h2>
              <div className="space-y-1">
                {tableOfContents.map((item) => (
                  <TOCItem
                    key={item.id}
                    item={item}
                    isActive={activeSection === item.id}
                    onClick={() => scrollToSection(item.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-16">
            {/* Section 1: Acceptance of Terms */}
            <section data-section="acceptance" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <FileText className="w-8 h-8 mr-3" />
                1. Acceptance of Terms
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  These Terms and Conditions ("Terms") constitute a legally binding agreement between you ("User," "you," or "your") and TokPay Inc., a company incorporated in Zambia ("TokPay," "Company," "we," "us," or "our").
                </p>
                <p>
                  By accessing, downloading, or using any of our Services, including but not limited to our website (www.tokpay.xyz), mobile applications, APIs, or any related services, you acknowledge that you have read, understood, and agree to be bound by these Terms.
                </p>
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-3">Important:</h4>
                  <p>If you do not agree to these Terms, you must not access or use our Services. Your continued use of the Services constitutes your acceptance of any modifications to these Terms.</p>
                </div>
              </div>
            </section>

            {/* Section 2: Definitions */}
            <section data-section="definitions" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <BookOpen className="w-8 h-8 mr-3" />
                2. Definitions
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>For the purposes of these Terms, the following definitions apply:</p>
                
                <div className="grid gap-4">
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-3">"Services"</h4>
                    <p>All products and services offered by TokPay, including cross-border payments, cryptocurrency trading, Treasury Bill investments, digital wallet functionality, and related financial services.</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-3">"Digital Assets"</h4>
                    <p>Cryptocurrencies, tokens, and other blockchain-based digital representations of value that can be digitally traded and transferred.</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-3">"Wallet"</h4>
                    <p>The digital storage solution provided by TokPay for holding, managing, and transacting with fiat currencies and digital assets.</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-3">"KYC"</h4>
                    <p>Know Your Customer procedures required for identity verification and regulatory compliance.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Eligibility Requirements */}
            <section data-section="eligibility" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <UserCheck className="w-8 h-8 mr-3" />
                3. Eligibility Requirements
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Age Requirements</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>You must be at least <strong>18 years old</strong> or the legal age of majority in your jurisdiction</li>
                    <li>In certain jurisdictions, you may need to be 21 years or older</li>
                    <li>Proof of age may be required during account verification</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Legal Capacity</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>You must have the legal capacity to enter into binding contracts</li>
                    <li>You must not be legally restricted from using financial services</li>
                    <li>You represent that all information provided is accurate and truthful</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Jurisdictional Restrictions</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Services may not be available in all countries or regions</li>
                    <li>You must comply with all applicable laws in your jurisdiction</li>
                    <li>You are not located in a sanctioned country or region</li>
                    <li>You are not on any government sanctions or restricted persons lists</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4: Account Responsibilities */}
            <section data-section="account-responsibilities" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Users className="w-8 h-8 mr-3" />
                4. Account Responsibilities
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Account Creation and Maintenance</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Provide accurate, current, and complete information during registration</li>
                    <li>Maintain and promptly update your account information</li>
                    <li>Complete identity verification (KYC) procedures as required</li>
                    <li>Use only one account per person unless explicitly authorized</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">Security Responsibilities</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Maintain the confidentiality of your login credentials</li>
                    <li>Use strong, unique passwords and enable two-factor authentication</li>
                    <li>Immediately notify TokPay of any unauthorized access or security breaches</li>
                    <li>Do not share your account with others or allow others to use your credentials</li>
                    <li>Log out of your account when using shared or public devices</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Account Activity</h4>
                  <p>You are fully responsible for all activities that occur under your account, whether authorized by you or not. This includes:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>All transactions and transfers made through your account</li>
                    <li>Any fees or charges incurred</li>
                    <li>Compliance with applicable laws and regulations</li>
                    <li>Monitoring your account for unauthorized activities</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 5: Use of Services */}
            <section data-section="service-usage" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                5. Use of Services
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Permitted Use</h4>
                  <p>You may use our Services only for lawful purposes and in accordance with these Terms. Permitted activities include:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Sending and receiving cross-border payments</li>
                    <li>Trading supported cryptocurrencies</li>
                    <li>Investing in Treasury Bills and other approved financial instruments</li>
                    <li>Managing your digital wallet and financial assets</li>
                    <li>Accessing educational resources and market information</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Compliance Requirements</h4>
                  <p>When using our Services, you must:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Comply with all applicable federal, state, and local laws and regulations</li>
                    <li>Adhere to anti-money laundering (AML) and counter-terrorism financing (CTF) requirements</li>
                    <li>Respect intellectual property rights of TokPay and third parties</li>
                    <li>Provide truthful and accurate information in all interactions</li>
                    <li>Report suspicious activities or potential violations</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Service Limitations</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Services are subject to transaction limits and geographic restrictions</li>
                    <li>Certain features may require additional verification or approval</li>
                    <li>We reserve the right to modify or discontinue Services with notice</li>
                    <li>Service availability may vary by jurisdiction</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6: Financial Transactions */}
            <section data-section="financial-transactions" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <CreditCard className="w-8 h-8 mr-3" />
                6. Financial Transactions
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Transaction Finality</h4>
                  <p>All transactions processed through our Services are <strong>final and irreversible</strong> once confirmed on the blockchain or processed through our systems. This includes:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Cryptocurrency transfers and trades</li>
                    <li>Cross-border payment transfers</li>
                    <li>Investment purchases and redemptions</li>
                    <li>Wallet-to-wallet transfers</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Transaction Processing</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Transaction processing times may vary based on network conditions</li>
                    <li>We are not liable for delays caused by blockchain network congestion</li>
                    <li>Failed transactions may result in funds being returned to your account</li>
                    <li>You are responsible for ensuring sufficient account balance for transactions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Exchange Rates and Market Risks</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Exchange rates are determined at the time of transaction execution</li>
                    <li>Rates may fluctuate rapidly and are subject to market conditions</li>
                    <li>You accept all risks associated with market volatility</li>
                    <li>Past performance does not guarantee future results</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Third-Party Service Dependencies</h4>
                  <p>Our Services may rely on third-party providers for:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Blockchain network infrastructure</li>
                    <li>Banking and payment processing</li>
                    <li>Identity verification services</li>
                    <li>Market data and pricing information</li>
                  </ul>
                  <p className="mt-3">TokPay is not liable for outages, delays, or failures of third-party services.</p>
                </div>
              </div>
            </section>

            {/* Section 7: Fees and Charges */}
            <section data-section="fees-charges" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <DollarSign className="w-8 h-8 mr-3" />
                7. Fees and Charges
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Fee Structure</h4>
                  <p>TokPay charges fees for various services, which may include:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Transaction fees for cross-border payments</li>
                    <li>Trading fees for cryptocurrency transactions</li>
                    <li>Network fees for blockchain transactions</li>
                    <li>Currency conversion fees</li>
                    <li>Account maintenance fees (if applicable)</li>
                    <li>Premium service fees</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Fee Disclosure</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>All applicable fees are disclosed before transaction confirmation</li>
                    <li>Fee schedules are available on our website and mobile application</li>
                    <li>Fees may vary based on transaction amount, type, and destination</li>
                    <li>Network fees are set by blockchain networks, not TokPay</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">Fee Changes</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Fees may change from time to time with reasonable notice</li>
                    <li>Changes will be communicated through our platform or via email</li>
                    <li>Continued use of Services constitutes acceptance of fee changes</li>
                    <li>Some fees may change without prior notice due to market conditions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Payment of Fees</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Fees are automatically deducted from your account balance</li>
                    <li>You must maintain sufficient balance to cover applicable fees</li>
                    <li>Unpaid fees may result in service suspension or account closure</li>
                    <li>All fees are non-refundable unless otherwise specified</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 8: Prohibited Activities */}
            <section data-section="prohibited-activities" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Ban className="w-8 h-8 mr-3" />
                8. Prohibited Activities
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Strictly Prohibited</h4>
                  <p>You may not use our Services for any illegal or prohibited activities, including:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Money laundering, terrorist financing, or other criminal activities</li>
                    <li>Fraud, scams, or deceptive practices</li>
                    <li>Transactions involving illegal goods or services</li>
                    <li>Gambling or gaming activities (where prohibited)</li>
                    <li>Tax evasion or avoidance schemes</li>
                    <li>Sanctions violations or prohibited country transactions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Platform Misuse</h4>
                  <p>The following activities are strictly forbidden:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Creating multiple accounts to circumvent limits or restrictions</li>
                    <li>Using automated systems or bots without authorization</li>
                    <li>Attempting to hack, disrupt, or gain unauthorized access to systems</li>
                    <li>Reverse engineering, decompiling, or analyzing our software</li>
                    <li>Transmitting viruses, malware, or other harmful code</li>
                    <li>Impersonating other users or providing false information</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Market Manipulation</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Market manipulation, including pump and dump schemes</li>
                    <li>Insider trading or using non-public information</li>
                    <li>Creating artificial market conditions or false trading volumes</li>
                    <li>Coordinated trading activities to manipulate prices</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Consequences of Prohibited Activities</h4>
                  <p>Engaging in prohibited activities may result in:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Immediate account suspension or termination</li>
                    <li>Freezing of assets pending investigation</li>
                    <li>Reporting to law enforcement or regulatory authorities</li>
                    <li>Legal action to recover damages</li>
                    <li>Forfeiture of account balances</li>
                  </ul>
                </div>
              </div>
            </section>
            {/* Section 9: KYC and Compliance */}
            <section data-section="kyc-compliance" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Scale className="w-8 h-8 mr-3" />
                9. KYC and Compliance
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Identity Verification</h4>
                  <p>TokPay is required by law to verify the identity of our users. This process may include:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Providing government-issued identification documents</li>
                    <li>Proof of address verification</li>
                    <li>Facial recognition or biometric verification</li>
                    <li>Source of funds documentation</li>
                    <li>Additional information as required by regulatory authorities</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Ongoing Monitoring</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We continuously monitor transactions for suspicious activities</li>
                    <li>You may be required to provide updated information periodically</li>
                    <li>Enhanced due diligence may be required for high-risk transactions</li>
                    <li>We may request additional documentation at any time</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">Regulatory Reporting</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We may be required to report transactions to regulatory authorities</li>
                    <li>Suspicious activities will be reported to financial intelligence units</li>
                    <li>Tax reporting may be required in certain jurisdictions</li>
                    <li>We cooperate with lawful requests from government agencies</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Consequences of Non-Compliance</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Failure to provide required documentation may result in account restrictions</li>
                    <li>Suspicious or incomplete verification may lead to account closure</li>
                    <li>Funds may be frozen pending investigation</li>
                    <li>Legal reporting obligations may be triggered</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 10: Intellectual Property */}
            <section data-section="intellectual-property" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Lock className="w-8 h-8 mr-3" />
                10. Intellectual Property
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Ownership Rights</h4>
                  <p>All intellectual property rights in our Services are owned by TokPay or our licensors, including:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Software, code, and algorithms</li>
                    <li>Brand names, logos, and trademarks</li>
                    <li>User interface designs and graphics</li>
                    <li>Documentation, whitepapers, and educational materials</li>
                    <li>Patents, trade secrets, and proprietary technology</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">License Grant</h4>
                  <p>We grant you a limited, non-exclusive, non-transferable license to:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Access and use our Services for personal or business purposes</li>
                    <li>Use our software and applications as intended</li>
                    <li>Access educational and informational materials</li>
                  </ul>
                  <p className="mt-3">This license does not permit redistribution, modification, or commercial use without authorization.</p>
                </div>
                
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Prohibited Uses</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Reverse engineering, decompiling, or disassembling our software</li>
                    <li>Creating derivative works based on our intellectual property</li>
                    <li>Using our trademarks without written permission</li>
                    <li>Scraping, crawling, or automated data collection</li>
                    <li>Commercial exploitation of our platform or content</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">User Content</h4>
                  <p>You retain ownership of content you create or upload, but grant us a license to:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Use, reproduce, and display content necessary to provide Services</li>
                    <li>Modify and adapt content for technical purposes</li>
                    <li>Distribute content through our platform and services</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 11: Privacy and Data Protection */}
            <section data-section="privacy-data" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                11. Privacy and Data Protection
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Data Collection</h4>
                  <p>We collect various types of information to provide and improve our Services:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Personal identification information</li>
                    <li>Financial and transaction data</li>
                    <li>Device and usage information</li>
                    <li>Location data</li>
                    <li>Communication records</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Data Usage</h4>
                  <p>Your data is used for the following purposes:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Providing and maintaining our Services</li>
                    <li>Security and fraud prevention</li>
                    <li>Regulatory compliance and reporting</li>
                    <li>Customer support and communication</li>
                    <li>Service improvement and development</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Data Sharing</h4>
                  <p>We may share your information with:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Regulatory and government authorities (as required by law)</li>
                    <li>Financial institutions and payment processors</li>
                    <li>Service providers and business partners</li>
                    <li>Legal and professional advisors</li>
                    <li>In connection with business transfers</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">Data Security</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We implement industry-standard security measures</li>
                    <li>Data is encrypted in transit and at rest</li>
                    <li>Regular security audits and testing</li>
                    <li>Employee training on data protection</li>
                    <li>Incident response procedures</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Your Rights</h4>
                  <p>Depending on your jurisdiction, you may have rights to:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Access and review your personal information</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Object to certain processing activities</li>
                    <li>Data portability</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 12: Disclaimers and Warranties */}
            <section data-section="disclaimers" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <AlertTriangle className="w-8 h-8 mr-3" />
                12. Disclaimers and Warranties
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">No Investment Advice</h4>
                  <p>TokPay does not provide investment, financial, or legal advice. Our Services include:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Execution-only services for financial transactions</li>
                    <li>Market information for informational purposes only</li>
                    <li>No recommendations or endorsements of specific investments</li>
                    <li>You are solely responsible for investment decisions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">As-Is Basis</h4>
                  <p>Our Services are provided "as is" and "as available" without warranties of any kind:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>No warranty of merchantability or fitness for particular purpose</li>
                    <li>No warranty of uninterrupted or error-free service</li>
                    <li>No warranty regarding accuracy of information or data</li>
                    <li>No warranty against viruses or harmful components</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Market Risks</h4>
                  <p>You acknowledge and accept the following risks:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Cryptocurrency markets are highly volatile</li>
                    <li>Prices can fluctuate rapidly and significantly</li>
                    <li>Past performance does not guarantee future results</li>
                    <li>You may lose some or all of your investment</li>
                    <li>Regulatory changes may affect asset values</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Technical Risks</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Blockchain networks may experience outages or congestion</li>
                    <li>Software bugs or vulnerabilities may exist</li>
                    <li>Cyber attacks and security breaches are possible</li>
                    <li>Technical failures may result in loss of access or funds</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 13: Limitation of Liability */}
            <section data-section="limitation-liability" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Scale className="w-8 h-8 mr-3" />
                13. Limitation of Liability
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Cap on Liability</h4>
                  <p>To the maximum extent permitted by law, TokPay's total liability shall not exceed:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>The greater of $100 USD or the fees paid to us in the past 6 months</li>
                    <li>Direct damages only, excluding indirect and consequential damages</li>
                    <li>This cap applies to all claims, regardless of the legal theory</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Excluded Damages</h4>
                  <p>TokPay shall not be liable for any indirect, incidental, or consequential damages, including:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Lost profits or revenue</li>
                    <li>Loss of business opportunities</li>
                    <li>Damage to reputation or goodwill</li>
                    <li>Emotional distress or inconvenience</li>
                    <li>Loss of data or information</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Force Majeure</h4>
                  <p>We are not liable for delays or failures caused by events beyond our reasonable control:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Natural disasters and acts of God</li>
                    <li>War, terrorism, or civil unrest</li>
                    <li>Government actions or regulatory changes</li>
                    <li>Internet or telecommunications failures</li>
                    <li>Labor disputes or strikes</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Third-Party Services</h4>
                  <p>We are not responsible for:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Actions or omissions of third-party service providers</li>
                    <li>Blockchain network performance or security</li>
                    <li>Banking or payment processor issues</li>
                    <li>External market data providers</li>
                    <li>Integration partners or API providers</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 14: Indemnification */}
            <section data-section="indemnification" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                14. Indemnification
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Your Responsibility</h4>
                  <p>You agree to indemnify, defend, and hold harmless TokPay and its affiliates from:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Your use or misuse of our Services</li>
                    <li>Your violation of these Terms</li>
                    <li>Your infringement of third-party rights</li>
                    <li>Your violation of applicable laws or regulations</li>
                    <li>Claims arising from your content or conduct</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Indemnification Process</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We will notify you of any claim requiring indemnification</li>
                    <li>You must cooperate with our defense of the claim</li>
                    <li>We may assume exclusive defense and control of any matter</li>
                    <li>You may not settle any claim without our written consent</li>
                    <li>Costs and expenses include legal fees and settlements</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Scope of Coverage</h4>
                  <p>This indemnification obligation covers:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>All damages, losses, and liabilities</li>
                    <li>Legal fees and litigation costs</li>
                    <li>Settlements and judgments</li>
                    <li>Investigation and defense expenses</li>
                    <li>Third-party claims and government actions</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 15: Suspension and Termination */}
            <section data-section="suspension-termination" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Ban className="w-8 h-8 mr-3" />
                15. Suspension and Termination
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">Termination by You</h4>
                  <p>You may terminate your account at any time by:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Submitting a termination request through our platform</li>
                    <li>Contacting customer support</li>
                    <li>Following the account closure procedure</li>
                    <li>Settling all outstanding fees and obligations</li>
                  </ul>
                </div>
                
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-4">Termination by TokPay</h4>
                  <p>We may suspend or terminate your account for:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Violation of these Terms or applicable laws</li>
                    <li>Fraudulent or suspicious activities</li>
                    <li>Failure to pay fees or meet financial obligations</li>
                    <li>Providing false or misleading information</li>
                    <li>Security concerns or risk management decisions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Suspension Rights</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We may suspend accounts pending investigation</li>
                    <li>Suspension may affect access to funds and services</li>
                    <li>We will provide notice of suspension when possible</li>
                    <li>Suspension may be lifted if issues are resolved</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Effects of Termination</h4>
                  <p>Upon termination:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Your right to use our Services immediately ceases</li>
                    <li>Outstanding fees must be paid</li>
                    <li>Remaining funds will be returned after deducting fees</li>
                    <li>We may retain records as required by law</li>
                    <li>Certain provisions survive termination</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 16: Dispute Resolution */}
            <section data-section="dispute-resolution" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Gavel className="w-8 h-8 mr-3" />
                16. Dispute Resolution
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Informal Resolution</h4>
                  <p>Before initiating formal proceedings, you agree to:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Contact our customer support team first</li>
                    <li>Provide detailed description of the dispute</li>
                    <li>Allow 30 days for investigation and response</li>
                    <li>Negotiate in good faith to resolve the matter</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Arbitration Agreement</h4>
                  <p>Any unresolved disputes shall be resolved by binding arbitration:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Arbitration shall be conducted in Zambia</li>
                    <li>Proceedings shall be conducted in English</li>
                    <li>Arbitration rules of [specified institution] shall apply</li>
                    <li>Each party bears its own arbitration costs</li>
                    <li>Arbitrator's decision is final and binding</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Class Action Waiver</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Disputes must be brought on an individual basis only</li>
                    <li>You waive the right to participate in class actions</li>
                    <li>No consolidation of claims without consent</li>
                    <li>No representative or private attorney general actions</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Exceptions</h4>
                  <p>Notwithstanding the above, either party may seek:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Injunctive relief in court for intellectual property violations</li>
                    <li>Small claims court actions for disputes within jurisdictional limits</li>
                    <li>Regulatory complaints with appropriate authorities</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 17: Governing Law */}
            <section data-section="governing-law" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Globe className="w-8 h-8 mr-3" />
                17. Governing Law
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Applicable Law</h4>
                  <p>These Terms shall be governed by and construed in accordance with:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>The laws of the Republic of Zambia</li>
                    <li>Without regard to conflict of law principles</li>
                    <li>International treaties and conventions may apply</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Jurisdiction</h4>
                  <p>For any disputes not subject to arbitration:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Exclusive jurisdiction shall be in the courts of Zambia</li>
                    <li>You consent to personal jurisdiction in these courts</li>
                    <li>Venue shall be proper in Lusaka, Zambia</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">International Use</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We make no representation that Services are appropriate globally</li>
                    <li>You are responsible for compliance with local laws</li>
                    <li>Some provisions may be unenforceable in certain jurisdictions</li>
                    <li>Export controls and sanctions laws apply</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 18: Changes to Terms */}
            <section data-section="changes-terms" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <RefreshCw className="w-8 h-8 mr-3" />
                18. Changes to Terms
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Modification Rights</h4>
                  <p>We reserve the right to modify these Terms at any time:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Changes may reflect new services or features</li>
                    <li>Updates for legal or regulatory compliance</li>
                    <li>Improvements based on user feedback</li>
                    <li>Market conditions or business needs</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Notification Process</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We will provide notice of material changes</li>
                    <li>Notification may be via email, platform notice, or website</li>
                    <li>Changes become effective after the notice period</li>
                    <li>Typically 30 days notice for significant changes</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 19: Contact Information */}
            <section data-section="contact-information" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Phone className="w-8 h-8 mr-3" />
                19. Contact Information
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Official Communications</h4>
                  <p>For questions, concerns, or legal notices:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Email: legal@tokpay.xyz</li>
                    <li>Website: www.tokpay.xyz</li>
                    <li>Support: support@tokpay.xyz</li>
                    <li>Compliance: compliance@tokpay.xyz</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Physical Address</h4>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-lime-400" />
                    <div>
                      <p>TokPay Inc.</p>
                      <p>Lusaka, Zambia</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">Response Times</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Customer support: Within 24-48 hours</li>
                    <li>Legal notices: Within 5 business days</li>
                    <li>Compliance matters: Within 3 business days</li>
                    <li>Emergency security issues: Immediate attention</li>
                  </ul>
                </div>
              </div>
            </section>
            </div>
            </div>
            </div>
            <section className="bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <Footer />
      </div>
      </section>
            </div>

)
}

  export default TermsConditions;