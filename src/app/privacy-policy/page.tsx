"use client"
import React, { useState, useEffect } from 'react';
import { ChevronRight, Shield, Eye, Lock, Globe, FileText, Cookie, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import Footer from '@/components/footer';
import Header from '@/components/header';
import SvgSqaureBoxes from '@/components/svg-sqaure-boxes';

const PrivacyPolicy = () => {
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
    { id: 'introduction', title: '1. Introduction', icon: FileText },
    { id: 'who-we-are', title: '2. Who We Are', icon: Shield },
    { id: 'data-collection', title: '3. What Data Do We Collect', icon: Eye },
    { id: 'children-privacy', title: '4. Children\'s Privacy', icon: Shield },
    { id: 'data-collection-methods', title: '5. How We Collect Data', icon: Eye },
    { id: 'data-usage', title: '6. How We Use Your Data', icon: Lock },
    { id: 'blockchain-considerations', title: '7. Blockchain-Specific Considerations', icon: Globe },
    { id: 'data-storage', title: '8. Data Transfer & Storage', icon: Lock },
    { id: 'data-sharing', title: '9. Data Sharing & Disclosure', icon: Globe },
    { id: 'crypto-disclosures', title: '10. Cryptocurrency-Specific Disclosures', icon: Globe },
    { id: 'data-retention', title: '11. Data Retention & Deletion', icon: FileText },
    { id: 'privacy-rights', title: '12. Your Privacy Rights', icon: Shield },
    { id: 'marketing', title: '13. Marketing Communications', icon: Mail },
    { id: 'cookies', title: '14. Cookies & Tracking', icon: Cookie },
    { id: 'third-party', title: '15. Third-Party Services', icon: ExternalLink },
    { id: 'data-breach', title: '16. Data Breach Notification', icon: Shield },
    { id: 'policy-updates', title: '17. Policy Updates', icon: FileText },
    { id: 'international', title: '18. International Considerations', icon: Globe },
    { id: 'contact', title: '19. Contact Us', icon: Phone }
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
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn how TokPay collects, uses, and protects your personal data across our blockchain-based financial services, website, app, and all related services.
          </p>
        </div>
      </section>

        <section className='bg-gray-950'>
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
            {/* Section 1: Introduction */}
            <section data-section="introduction" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <FileText className="w-8 h-8 mr-3" />
                1. Introduction
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  This Privacy Policy (the "Policy") represents the privacy notice of TokPay Inc., a Delaware corporation 
                  (together with all subsidiaries thereof, the "Company," "TokPay," "we," "us," or "our") regarding the 
                  collection, use, and management of personal information belonging to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-6">
                  <li>All visitors ("Website Visitors") to the Company's website located at www.tokpay.xyz (the "Website")</li>
                  <li>Anyone who downloads or uses ("App Users") the Company's mobile application available on Google Play Store (the "App")</li>
                  <li>Anyone who enrolls for the Services of the Company ("Users" or "Customers")</li>
                </ul>
                <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6 mt-6">
                  <h4 className="font-semibold text-lime-400 mb-2">Important Note:</h4>
                  <p>This Privacy Policy applies specifically to TokPay's blockchain and cryptocurrency services. Digital asset transactions may create additional privacy considerations due to the public nature of blockchain networks.</p>
                </div>
              </div>
            </section>

            {/* Section 2: Who We Are */}
            <section data-section="who-we-are" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                2. Who We Are
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  TokPay Inc. is a financial technology company specializing in blockchain-based financial services, 
                  with the registered address: Imboswa road, plot 774 Avondale, Lusaka Zambia. Country of Incorporation: Zambia.
                </p>
                <p>
                  For purposes of how we use your personal information across our platforms (e.g., our website and mobile app) 
                  in the ways described in this Privacy Policy, TokPay Inc. is the primary data controller.
                </p>
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-white mb-3">Our Commitment</h4>
                  <p>We are committed to safeguarding the personal information of our customers, users, employees, and other stakeholders while providing innovative blockchain-based financial services.</p>
                </div>
              </div>
            </section>

            {/* Section 3: Data Collection */}
            <section data-section="data-collection" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Eye className="w-8 h-8 mr-3" />
                3. What Data Do We Collect
              </h2>
              <div className="space-y-8 text-gray-300 leading-relaxed">
                <p>The information we may collect about you will vary depending on how you interact with our Services. It may include the following:</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">3.1 Identity & Verification</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Personal identification information</li>
                      <li>Government-issued identity documents</li>
                      <li>Social Security Number (SSN) or ITIN</li>
                      <li>Biometric data and facial recognition</li>
                      <li>Address verification documents</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">3.2 Financial Information</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Bank account information and statements</li>
                      <li>Income verification and employment data</li>
                      <li>Credit history and creditworthiness</li>
                      <li>Investment portfolio information</li>
                      <li>Tax identification and reporting</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">3.3 Transaction & Blockchain Data</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Cryptocurrency wallet addresses</li>
                      <li>Transaction history and amounts</li>
                      <li>Blockchain transaction hashes</li>
                      <li>Cross-border payment details</li>
                      <li>Treasury Bill investment records</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">3.4 Technical & Device Data</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Device identifiers and operating system</li>
                      <li>IP address and browser information</li>
                      <li>Location data (when permitted)</li>
                      <li>App usage patterns and preferences</li>
                      <li>Security logs and authentication data</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Children's Privacy */}
            <section data-section="children-privacy" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                4. Children's Privacy
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-red-400 mb-3">Age Restrictions</h4>
                  <p>Our Services are not intended for persons under 18 years of age (or 21 years in certain states). We do not knowingly collect personal information from minors.</p>
                </div>
                <p>
                  If you are under the applicable age limit, do not use our Services or provide any information to us. 
                  If we learn we have collected personal information from a minor, we will immediately delete that information 
                  and close any associated accounts.
                </p>
                <p>
                  If you believe we might have information from a child under the applicable age limit, 
                  please contact us at <a href="mailto:admin@tokpay.xyz" className="text-lime-400 underline">admin@tokpay.xyz</a>
                </p>
              </div>
            </section>

            {/* Section 5: Data Collection Methods */}
            <section data-section="data-collection-methods" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Eye className="w-8 h-8 mr-3" />
                5. How We Collect Your Data
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>We collect data through various methods when you interact with our Services:</p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">Direct Collection</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Account registration processes</li>
                      <li>Transaction requests</li>
                      <li>Customer support communications</li>
                      <li>Voluntary surveys and feedback</li>
                      <li>Referral program participation</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-400/10 border border-blue-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-400 mb-4">Automatic Collection</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>App usage and device information</li>
                      <li>Location data (when enabled)</li>
                      <li>Cookies and tracking technologies</li>
                      <li>Network and security logs</li>
                      <li>Error reports and crash data</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-400/10 border border-purple-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-purple-400 mb-4">Third-Party Sources</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Identity verification services</li>
                      <li>Credit bureaus and financial institutions</li>
                      <li>Blockchain networks and transaction data</li>
                      <li>Fraud prevention and AML screening</li>
                      <li>Government databases and sanctions lists</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Data Usage */}
            <section data-section="data-usage" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Lock className="w-8 h-8 mr-3" />
                6. How We Use Your Data
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>We collect and use your personal information for the following purposes:</p>
                
                <div className="space-y-6">
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">6.1 Service Provision</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium mb-2">Account Management:</p>
                        <p className="text-sm text-gray-400">Creating, maintaining, and securing user accounts</p>
                      </div>
                      <div>
                        <p className="font-medium mb-2">Transaction Processing:</p>
                        <p className="text-sm text-gray-400">Executing cross-border payments, crypto transactions, TB investments</p>
                      </div>
                      <div>
                        <p className="font-medium mb-2">Identity Verification:</p>
                        <p className="text-sm text-gray-400">Complying with KYC (Know Your Customer) requirements</p>
                      </div>
                      <div>
                        <p className="font-medium mb-2">Customer Support:</p>
                        <p className="text-sm text-gray-400">Providing assistance and resolving issues</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">6.2 Legal & Regulatory Compliance</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>AML/BSA Compliance: Anti-money laundering and Bank Secrecy Act requirements</li>
                      <li>Sanctions Screening: OFAC and other sanctions list monitoring</li>
                      <li>Tax Reporting: Generating 1099 forms and other required tax documents</li>
                      <li>Regulatory Reporting: Submitting required reports to FinCEN and other agencies</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">6.3 Security & Fraud Prevention</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Transaction Monitoring: Detecting suspicious or fraudulent activity</li>
                      <li>Risk Assessment: Evaluating transaction and account risks</li>
                      <li>Security Enhancement: Protecting against cyber threats</li>
                      <li>Investigation Support: Assisting law enforcement investigations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 7: Blockchain Considerations */}
            <section data-section="blockchain-considerations" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Globe className="w-8 h-8 mr-3" />
                7. Blockchain-Specific Data Considerations
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">7.1 Public Blockchain Data</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cryptocurrency transactions are recorded on public blockchains</li>
                    <li>Transaction amounts, addresses, and timestamps may be publicly visible</li>
                    <li>While wallet addresses are pseudonymous, they may be linked to your identity</li>
                    <li>Blockchain data is immutable and cannot be deleted or modified</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">7.2 Privacy Coins & Enhanced Privacy</h4>
                  <p>We may support privacy-focused cryptocurrencies with enhanced anonymity features. Privacy coin transactions may have different visibility characteristics, and we comply with all applicable regulations regarding privacy coins.</p>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">7.3 Blockchain Analytics</h4>
                  <p>We may use blockchain analytics tools to monitor transactions for compliance. These tools help detect suspicious activity and ensure regulatory compliance. Analysis may involve tracing transaction histories across multiple addresses.</p>
                </div>
              </div>
            </section>

            {/* Section 8: Data Transfer & Storage */}
            <section data-section="data-storage" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Lock className="w-8 h-8 mr-3" />
                8. How We Transfer and Store Your Data
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">8.1 Data Security</h4>
                  <p>We implement industry-leading security measures to protect your personal information:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Encryption: All data is encrypted in transit and at rest using advanced encryption standards</li>
                    <li>Access Controls: Strict role-based access controls and authentication requirements</li>
                    <li>Security Audits: Regular security assessments and penetration testing</li>
                    <li>Incident Response: Comprehensive incident response and breach notification procedures</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">8.2 International Data Transfers</h4>
                  <p>We may transfer your personal data to third parties or affiliates located outside the United States, including but not limited to Zambia, Africa, United Kingdom, European Union member states, and other jurisdictions where we operate or have service providers.</p>
                  <p className="mt-3">When we transfer data internationally, we ensure:</p>
                  <ul className="list-disc list-inside space-y-2 mt-2">
                    <li>Compliance with applicable data protection laws</li>
                    <li>Implementation of appropriate safeguards (such as Standard Contractual Clauses)</li>
                    <li>Adequate protection measures for your personal information</li>
                    <li>Binding corporate rules and privacy certifications where applicable</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">8.3 Storage and Infrastructure</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cloud Storage: We use reputable cloud service providers with robust security measures</li>
                    <li>Data Centers: Information is stored in secure, compliant data centers</li>
                    <li>Backup Systems: Regular backups ensure data availability and integrity</li>
                    <li>Geographic Distribution: Data may be stored across multiple secure locations</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 9: Data Sharing & Disclosure */}
            <section data-section="data-sharing" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Globe className="w-8 h-8 mr-3" />
                9. Data Sharing and Disclosure
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>We may share your personal data in the following circumstances:</p>
                
                <div className="space-y-6">
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">9.1 Service Providers and Business Partners</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Payment processors and financial institutions</li>
                      <li>Blockchain network operators and validators</li>
                      <li>Identity verification and KYC service providers</li>
                      <li>Credit bureaus and background check services</li>
                      <li>Cloud storage and technology infrastructure providers</li>
                      <li>Customer support and call center services</li>
                      <li>Marketing and analytics service providers</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">9.2 Legal and Regulatory Requirements</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Law enforcement agencies and government authorities</li>
                      <li>Financial regulators (FinCEN, SEC, CFTC, state regulators)</li>
                      <li>Tax authorities (IRS and state tax agencies)</li>
                      <li>Anti-money laundering and sanctions screening services</li>
                      <li>Court orders, subpoenas, and legal processes</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">9.3 Business Transactions</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Mergers, acquisitions, or asset sales</li>
                      <li>Due diligence processes for business transactions</li>
                      <li>Restructuring or bankruptcy proceedings</li>
                      <li>Investor relations and financing activities</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">9.4 Safety and Security</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Fraud prevention and investigation</li>
                      <li>Protecting rights and property of TokPay and users</li>
                      <li>Emergency situations involving safety or security</li>
                      <li>Compliance with platform policies and terms of service</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 10: Cryptocurrency-Specific Disclosures */}
            <section data-section="crypto-disclosures" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Globe className="w-8 h-8 mr-3" />
                10. Cryptocurrency-Specific Disclosures
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                  <h4 className="font-semibold text-yellow-400 mb-4">10.1 Blockchain Transaction Visibility</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Most cryptocurrency transactions are publicly recorded on blockchains</li>
                    <li>Transaction details may be visible to anyone with access to blockchain explorers</li>
                    <li>Wallet addresses, while pseudonymous, may be linked to your identity through various means</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">10.2 Third-Party Blockchain Services</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>We may use third-party blockchain infrastructure and analytics services</li>
                    <li>These services may have their own data collection and privacy practices</li>
                    <li>Some blockchain operations require interaction with decentralized networks</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">10.3 Regulatory Compliance</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Cryptocurrency transactions are subject to extensive regulatory reporting</li>
                    <li>We may be required to share transaction data with multiple regulatory agencies</li>
                    <li>International transfers may trigger additional compliance requirements</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 11: Data Retention & Deletion */}
            <section data-section="data-retention" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <FileText className="w-8 h-8 mr-3" />
                11. Data Retention and Deletion
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">11.1 Retention Periods</h4>
                  <p>We retain personal information for different periods based on the type of data and legal requirements:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Account Information: For the duration of your account relationship plus 7 years</li>
                    <li>Transaction Records: Minimum 5 years as required by financial regulations</li>
                    <li>Identity Verification: 5 years after account closure</li>
                    <li>Tax Records: As required by IRS and state tax authorities (typically 7 years)</li>
                    <li>AML/BSA Records: 5 years from transaction date or account closure</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">11.2 Account Deletion</h4>
                  <p>Users may request account deletion, subject to:</p>
                  <ul className="list-disc list-inside space-y-2 mt-3">
                    <li>Completion of all pending transactions</li>
                    <li>Resolution of any disputes or claims</li>
                    <li>Compliance with legal retention requirements</li>
                    <li>Satisfaction of regulatory obligations</li>
                  </ul>
                </div>
                
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="font-semibold text-lime-400 mb-4">11.3 Data Anonymization</h4>
                  <p>In some cases, we may anonymize personal information so it can no longer be associated with a specific individual. Anonymized data may be retained and used for legitimate business purposes without restriction.</p>
                </div>
              </div>
            </section>

            {/* Section 12: Your Privacy Rights */}
            <section data-section="privacy-rights" className="space-y-6">
              <h2 className="text-4xl font-bold text-lime-400 flex items-center">
                <Shield className="w-8 h-8 mr-3" />
                12. Your Privacy Rights
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>Depending on your jurisdiction, you may have the following rights regarding your personal information:</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-lime-400 mb-4">Access Rights</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Right to know what personal information we collect and how we use it</li>
                      <li>Right to request copies of your personal information</li>
                      <li>Right to understand our data sharing practices</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-400/10 border border-blue-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-400 mb-4">Correction Rights</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Right to request correction of inaccurate personal information</li>
                      <li>Right to complete incomplete personal information</li>
                      <li>Right to update outdated information</li>
                    </ul>
                  </div>
                  
                  <div className="bg-purple-400/10 border border-purple-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-purple-400 mb-4">Deletion Rights</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Right to request deletion of personal information (subject to legal limitations)</li>
                      <li>Right to be forgotten where legally permissible</li>
                      <li>Right to close your account and delete associated data</li>
                    </ul>
                  </div>
                  
                  <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-6">
                    <h4 className="font-semibold text-yellow-400 mb-4">Portability Rights</h4>
                    <ul className="list-disc list-inside space-y-2 text-sm">
                      <li>Right to receive your personal information in a portable format</li>
                      <li>Right to transfer your information to another service provider</li>
                      <li>Right to export your transaction history and account data</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
            {/* Section 13: Marketing Communications */}
<section data-section="marketing" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <Mail className="w-8 h-8 mr-3" />
    13. Marketing Communications
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 13.1 Consent-Based Marketing */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">13.1 Consent-Based Marketing</h4>
      <p>We only send marketing communications when you choose to receive them:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Marketing messages are sent only with your explicit consent</li>
        <li>You can opt-in to receive promotional offers and updates</li>
        <li>Preferences can be managed anytime in your account settings</li>
      </ul>
    </div>

    {/* 13.2 Opt-Out Rights */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">13.2 Opt-Out Rights</h4>
      <p>You have full control to stop marketing communications:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Unsubscribe from marketing emails at any time</li>
        <li>Stop text message marketing by replying “STOP”</li>
        <li>Account-related service messages remain active while your account is open</li>
      </ul>
    </div>

    {/* 13.3 Referral Programs */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">13.3 Referral Programs</h4>
      <p>We may offer rewards when you refer others to our services:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Referral rewards may be provided for successful referrals</li>
        <li>Referrers receive only aggregate information about program performance</li>
        <li>No specific transaction details are shared with referrers</li>
      </ul>
    </div>
  </div>
</section>
{/* Section 14: Cookies and Tracking Technologies */}
<section data-section="cookies" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <Cookie className="w-8 h-8 mr-3" /> 
    14. Cookies and Tracking Technologies
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 14.1 Types of Cookies */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">14.1 Types of Cookies</h4>
      <p>We use several categories of cookies and similar technologies to operate and improve our services:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li><span className="font-medium">Essential Cookies:</span> Required for core app functionality</li>
        <li><span className="font-medium">Analytics Cookies:</span> Help us understand usage patterns</li>
        <li><span className="font-medium">Marketing Cookies:</span> Support targeted advertising and promotions</li>
        <li><span className="font-medium">Security Cookies:</span> Protect against fraud and unauthorized access</li>
      </ul>
    </div>

    {/* 14.2 Cookie Management */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">14.2 Cookie Management</h4>
      <p>You have full control over how cookies are stored and used on your devices:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Adjust cookie settings through your device or browser preferences</li>
        <li>Disabling certain cookies may limit app functionality</li>
        <li>We provide in-app cookie preference management tools where available</li>
      </ul>
    </div>

    {/* 14.3 Do Not Track */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">14.3 Do Not Track</h4>
      <p>
        Our services do not currently respond to “Do Not Track” signals. 
        However, we provide other privacy controls and options to help you manage how your data is collected and used.
      </p>
    </div>
  </div>
</section>
{/* Section 15: Third-Party Services and Links */}
<section data-section="third-party" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <ExternalLink className="w-8 h-8 mr-3" />
    15. Third-Party Services and Links
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 15.1 Third-Party Integrations */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">15.1 Third-Party Integrations</h4>
      <p>Our Services may integrate with various third-party providers, such as:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Banking and payment providers</li>
        <li>Cryptocurrency exchanges and platforms</li>
        <li>Investment and brokerage services</li>
        <li>Identity verification services</li>
      </ul>
    </div>

    {/* 15.2 Third-Party Privacy Policies */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">15.2 Third-Party Privacy Policies</h4>
      <p>
        Each integrated third-party service maintains its own privacy policy and terms of service.
        We encourage you to review those policies before using their features or sharing personal information.
      </p>
    </div>

    {/* 15.3 Social Media and External Links */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">15.3 Social Media and External Links</h4>
      <p>
        Our Services may include links to external websites or social-media platforms.
        We are not responsible for the privacy practices or content of these external services.
      </p>
    </div>
  </div>
</section>
{/* Section 16: Data Breach Notification */}
<section data-section="data-breach" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <Shield className="w-8 h-8 mr-3" />
    16. Data Breach Notification
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 16.1 Incident Response */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">16.1 Incident Response</h4>
      <p>In the event of a data breach affecting personal information:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>We will investigate and contain the incident promptly</li>
        <li>Affected users will be notified as required by applicable law</li>
        <li>Regulatory authorities will be notified within required timeframes</li>
        <li>We will provide regular updates on the incident and remediation efforts</li>
      </ul>
    </div>

    {/* 16.2 User Responsibilities */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">16.2 User Responsibilities</h4>
      <p>If you suspect a security incident:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Change your account passwords immediately</li>
        <li>Contact our customer support team</li>
        <li>Monitor your accounts for unauthorized activity</li>
        <li>Report any suspicious activity to appropriate authorities</li>
      </ul>
    </div>
  </div>
</section>
{/* Section 17: Updates to This Privacy Policy */}
<section data-section="policy-updates" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <FileText className="w-8 h-8 mr-3" />
    17. Updates to This Privacy Policy
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 17.1 Policy Changes */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">17.1 Policy Changes</h4>
      <p>We may update this Privacy Policy from time to time to reflect:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Changes in our services or business practices</li>
        <li>New legal or regulatory requirements</li>
        <li>Enhanced privacy protections</li>
        <li>User feedback and requests</li>
      </ul>
    </div>

    {/* 17.2 Notification of Changes */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">17.2 Notification of Changes</h4>
      <p>When we make changes:</p>
      <ul className="list-disc list-inside space-y-2 mt-3">
        <li>Material changes will be communicated with advance notice</li>
        <li>Updated policies will be posted on our website and app</li>
        <li>Continued use of our Services constitutes acceptance of changes</li>
        <li>We may require explicit consent for significant changes</li>
      </ul>
    </div>
  </div>
</section>
{/* Section 18: International Privacy Considerations */}
<section data-section="international" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <Globe className="w-8 h-8 mr-3" />
    18. International Privacy Considerations
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    {/* 18.1 Cross-Border Operations */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">18.1 Cross-Border Operations</h4>
      <p>
        As a global financial technology company, we operate across multiple
        jurisdictions with varying privacy laws. We strive to meet the highest
        applicable privacy standards.
      </p>
    </div>

    {/* 18.2 Jurisdiction-Specific Rights */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">18.2 Jurisdiction-Specific Rights</h4>
      <p>
        Users in different jurisdictions may have different privacy rights. We
        will honor applicable local privacy laws and regulations.
      </p>
    </div>

    {/* 18.3 Regulatory Cooperation */}
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <h4 className="font-semibold text-lime-400 mb-4">18.3 Regulatory Cooperation</h4>
      <p>
        We cooperate with privacy regulators and data protection authorities in
        all jurisdictions where we operate.
      </p>
    </div>
  </div>
</section>
{/* Section 19: Contact Us */}
<section data-section="contact" className="space-y-6">
  <h2 className="text-4xl font-bold text-lime-400 flex items-center">
    <Mail className="w-8 h-8 mr-3" />
    19. Contact Us
  </h2>

  <div className="space-y-6 text-gray-300 leading-relaxed">
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
      <p>
        For questions, concerns, or requests regarding this Privacy Policy or our
        data practices, please contact us:
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <p><span className="font-semibold text-lime-400">Privacy Officer</span></p>
        <p>TokPay Inc.</p>
        <p>Imboswa Road, Plot 774, Avondale, Lusaka, Zambia</p>
        <p>Country of Incorporation: Zambia</p>
        <p className="mt-2">
          <span className="font-semibold text-lime-400">Email:</span>{' '}
          <a
            href="mailto:admin@tokpay.xyz"
            className="underline hover:text-lime-300"
          >
            admin@tokpay.xyz
          </a>
        </p>
        <p>
          <span className="font-semibold text-lime-400">Privacy Portal:</span>{' '}
          <a
            href="https://www.tokpay.com/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-lime-300"
          >
            www.tokpay.com/privacy-policy
          </a>
        </p>
      </div>
    </div>
  </div>
</section>


            </div>
            </div>
            </div>
            </section>
            <section className="bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <Footer />
      </div>
      </section>
            </div>
  )
}

  export default PrivacyPolicy;
