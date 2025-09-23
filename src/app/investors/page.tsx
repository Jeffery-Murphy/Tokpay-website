"use client"
import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, Download, Users, DollarSign, BarChart3, FileText, Mail, Phone, ExternalLink, ChevronRight, Play, ArrowUp, ArrowDown, Minus, Building, Globe, Shield, Target, Zap, Award, PieChart, Activity, TrendingDown } from 'lucide-react';
import Footer from '@/components/footer';
import Header from '@/components/header';
import SvgSqaureBoxes from '@/components/svg-sqaure-boxes';

const InvestorRelations = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const financialMetrics = [
    { label: 'Total Assets Under Management', value: '$2.8B', change: '+24.5%', trend: 'up' },
    { label: 'Active Users', value: '850K+', change: '+38.2%', trend: 'up' },
    { label: 'Transaction Volume (Q3)', value: '$5.2B', change: '+45.8%', trend: 'up' },
    { label: 'Revenue (YTD)', value: '$127M', change: '+52.3%', trend: 'up' },
    { label: 'Net Income (Q3)', value: '$18.4M', change: '+67.1%', trend: 'up' },
    { label: 'Operating Margin', value: '14.5%', change: '+2.1%', trend: 'up' }
  ];

  const stockData = [
    { month: 'Jan', price: 45.20 },
    { month: 'Feb', price: 48.75 },
    { month: 'Mar', price: 52.30 },
    { month: 'Apr', price: 49.80 },
    { month: 'May', price: 56.45 },
    { month: 'Jun', price: 61.20 },
    { month: 'Jul', price: 58.90 },
    { month: 'Aug', price: 64.15 },
    { month: 'Sep', price: 67.40 }
  ];

  const reports = [
    {
      title: 'Q3 2025 Earnings Report',
      type: 'Quarterly Report',
      date: 'October 15, 2025',
      size: '2.4 MB',
      format: 'PDF'
    },
    {
      title: 'Annual Report 2024',
      type: 'Annual Report',
      date: 'March 30, 2025',
      size: '8.7 MB',
      format: 'PDF'
    },
    {
      title: 'Q2 2025 Financial Results',
      type: 'Quarterly Report',
      date: 'July 20, 2025',
      size: '2.1 MB',
      format: 'PDF'
    },
    {
      title: 'Investor Presentation - Q3 2025',
      type: 'Presentation',
      date: 'October 16, 2025',
      size: '12.3 MB',
      format: 'PDF'
    }
  ];

  const events = [
    {
      title: 'Q4 2025 Earnings Call',
      date: 'January 25, 2026',
      time: '4:00 PM EST',
      type: 'Earnings Call',
      status: 'upcoming'
    },
    {
      title: 'TokPay Investor Day 2026',
      date: 'March 15, 2026',
      time: '9:00 AM EST',
      type: 'Investor Day',
      status: 'upcoming'
    },
    {
      title: 'Q3 2025 Earnings Call',
      date: 'October 16, 2025',
      time: '4:00 PM EST',
      type: 'Earnings Call',
      status: 'completed'
    }
  ];

  const news = [
    {
      title: 'TokPay Announces Strategic Partnership with Major African Banks',
      date: 'November 20, 2025',
      summary: 'Partnership will expand cross-border payment capabilities across 15 African nations.',
      category: 'Partnership'
    },
    {
      title: 'Q3 2025 Results Exceed Expectations with 67% Net Income Growth',
      date: 'October 16, 2025',
      summary: 'Strong performance driven by increased adoption of blockchain-based services.',
      category: 'Earnings'
    },
    {
      title: 'TokPay Receives $200M Series C Funding Round',
      date: 'September 8, 2025',
      summary: 'Funding led by Goldman Sachs and Andreessen Horowitz to accelerate global expansion.',
      category: 'Funding'
    }
  ];

  const MetricCard = ({ metric }:any) => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-lime-400/30 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-400 text-sm font-medium">{metric.label}</h3>
        <div className={`flex items-center space-x-1 text-sm ${
          metric.trend === 'up' ? 'text-lime-400' : 
          metric.trend === 'down' ? 'text-red-400' : 'text-gray-400'
        }`}>
          {metric.trend === 'up' && <ArrowUp className="w-4 h-4" />}
          {metric.trend === 'down' && <ArrowDown className="w-4 h-4" />}
          {metric.trend === 'neutral' && <Minus className="w-4 h-4" />}
          <span>{metric.change}</span>
        </div>
      </div>
      <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
    </div>
  );

  const TabButton = ({ id, label, isActive, onClick }:any) => (
    <button
      onClick={() => onClick(id)}
      className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
        isActive 
          ? 'bg-lime-400 text-black' 
          : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
      }`}
    >
      {label}
    </button>
  );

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
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Investor <span className="text-lime-400">Relations</span>
              </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Transparency, growth, and innovation at the forefront of blockchain-based financial services. 
                Discover TokPay's financial performance, strategic initiatives, and investment opportunities.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center mb-10 gap-4 sm:gap-6">
      <button className="bg-lime-400 text-black px-5 py-2.5 rounded-full font-normal transition-all duration-300 flex items-center w-full sm:w-auto hover:bg-lime-500">
        <Download className="w-5 h-5 mr-2" />
        Latest Report
      </button>

      <button className="border border-white text-white px-5 py-2.5 rounded-full font-normal transition-all duration-300 flex items-center w-full sm:w-auto hover:bg-white/10">
        <Calendar className="w-5 h-5 mr-2" />
        Upcoming Events
      </button>
    </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Key Financial Metrics</h2>
            <p className="text-gray-400 text-xl">Strong performance across all key indicators</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {financialMetrics.map((metric, index) => (
              <MetricCard key={index} metric={metric} />
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-4 mb-12">
            <TabButton 
              id="overview" 
              label="Company Overview" 
              isActive={activeTab === 'overview'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="reports" 
              label="Financial Reports" 
              isActive={activeTab === 'reports'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="events" 
              label="Events & Presentations" 
              isActive={activeTab === 'events'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="news" 
              label="News & Updates" 
              isActive={activeTab === 'news'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="governance" 
              label="Corporate Governance" 
              isActive={activeTab === 'governance'} 
              onClick={setActiveTab} 
            />
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-16">
              {/* Business Overview */}
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-lime-400 mb-6">About TokPay</h3>
                  <div className="space-y-4 text-gray-300 leading-relaxed">
                    <p>
                      TokPay Inc. is a leading financial technology company specializing in blockchain-based 
                      cross-border payments, cryptocurrency services, and digital financial solutions. 
                      Founded in 2020 and incorporated in Zambia, we serve over 850,000 active users across Africa and beyond.
                    </p>
                    <p>
                      Our innovative platform combines traditional financial services with cutting-edge blockchain 
                      technology, enabling seamless international money transfers, cryptocurrency trading, 
                      and Treasury Bill investments.
                    </p>
                    <p>
                      With $2.8B in assets under management and $5.2B in quarterly transaction volume, 
                      TokPay has established itself as a trusted leader in the African fintech ecosystem.
                    </p>
                  </div>
                </div>

                {/* Business Highlights */}
                <div className="grid gap-6">
                  <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Globe className="w-8 h-8 text-lime-400" />
                      <h4 className="text-xl font-semibold text-white">Global Reach</h4>
                    </div>
                    <p className="text-gray-300">Operating across 25+ countries with regulatory compliance in key markets including Zambia, Kenya, Nigeria, and South Africa.</p>
                  </div>

                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Shield className="w-8 h-8 text-lime-400" />
                      <h4 className="text-xl font-semibold text-white">Security First</h4>
                    </div>
                    <p className="text-gray-300">Bank-grade security with multi-signature wallets, cold storage, and comprehensive regulatory compliance.</p>
                  </div>

                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Target className="w-8 h-8 text-lime-400" />
                      <h4 className="text-xl font-semibold text-white">Innovation Focus</h4>
                    </div>
                    <p className="text-gray-300">Continuous product development with AI-powered analytics, DeFi integration, and next-generation payment solutions.</p>
                  </div>
                </div>
              </div>

              {/* Investment Highlights */}
              <div>
                <h3 className="text-3xl font-bold text-lime-400 mb-8">Investment Highlights</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center">
                    <TrendingUp className="w-10 h-10 text-lime-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">High Growth</h4>
                    <p className="text-gray-400 text-sm">52% revenue growth YTD with expanding market share</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center">
                    <Users className="w-10 h-10 text-lime-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">User Growth</h4>
                    <p className="text-gray-400 text-sm">850K+ active users with 38% YoY growth</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center">
                    <Award className="w-10 h-10 text-lime-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">Market Leader</h4>
                    <p className="text-gray-400 text-sm">Leading fintech platform in African markets</p>
                  </div>
                  
                  <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center">
                    <Zap className="w-10 h-10 text-lime-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">Innovation</h4>
                    <p className="text-gray-400 text-sm">Cutting-edge blockchain technology and AI integration</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-lime-400 mb-4">Financial Reports & Documents</h3>
                <p className="text-gray-400 text-xl">Access our latest financial reports, earnings releases, and regulatory filings</p>
              </div>

              <div className="grid gap-6">
                {reports.map((report, index) => (
                  <div key={index} className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-lime-400/30 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-lime-400/20 rounded-lg flex items-center justify-center">
                          <FileText className="w-6 h-6 text-lime-400" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-2">{report.title}</h4>
                          <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{report.date}</span>
                            </span>
                            <span>{report.type}</span>
                            <span>{report.size} • {report.format}</span>
                          </div>
                        </div>
                      </div>
                      <button className="bg-lime-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-lime-300 transition-colors flex items-center space-x-2">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* SEC Filings */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
                <h4 className="text-2xl font-bold text-white mb-6">SEC Filings & Regulatory Documents</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Form 10-K (Annual Report)</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Form 10-Q (Q3 2025)</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Proxy Statement</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Form 8-K (Current Reports)</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Insider Trading Reports</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-700">
                      <span className="text-white">Corporate Governance Guidelines</span>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-lime-400 mb-4">Investor Events & Presentations</h3>
                <p className="text-gray-400 text-xl">Stay informed about upcoming earnings calls, investor meetings, and corporate events</p>
              </div>

              {/* Upcoming Events */}
              <div>
                <h4 className="text-2xl font-bold text-white mb-6">Upcoming Events</h4>
                <div className="space-y-6">
                  {events.filter(event => event.status === 'upcoming').map((event, index) => (
                    <div key={index} className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-lime-400/20 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-lime-400" />
                          </div>
                          <div>
                            <h5 className="text-xl font-semibold text-white mb-2">{event.title}</h5>
                            <div className="flex items-center space-x-6 text-sm text-gray-300">
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{event.date}</span>
                              </span>
                              <span>{event.time}</span>
                              <span className="bg-lime-400/20 text-lime-400 px-2 py-1 rounded">{event.type}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-3">
                          <button className="border border-lime-400 text-lime-400 px-6 py-3 rounded-lg font-semibold hover:bg-lime-400 hover:text-black transition-colors">
                            Add to Calendar
                          </button>
                          <button className="bg-lime-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-lime-300 transition-colors flex items-center space-x-2">
                            <Play className="w-4 h-4" />
                            <span>Register</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Past Events */}
              <div>
                <h4 className="text-2xl font-bold text-white mb-6">Past Events & Recordings</h4>
                <div className="space-y-6">
                  {events.filter(event => event.status === 'completed').map((event, index) => (
                    <div key={index} className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                            <Play className="w-6 h-6 text-gray-400" />
                          </div>
                          <div>
                            <h5 className="text-xl font-semibold text-white mb-2">{event.title}</h5>
                            <div className="flex items-center space-x-6 text-sm text-gray-400">
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{event.date}</span>
                              </span>
                              <span>{event.time}</span>
                              <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded">{event.type}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-3">
                          <button className="text-lime-400 hover:text-lime-300 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2">
                            <Download className="w-4 h-4" />
                            <span>Transcript</span>
                          </button>
                          <button className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center space-x-2">
                            <Play className="w-4 h-4" />
                            <span>Watch Recording</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-lime-400 mb-4">News & Press Releases</h3>
                <p className="text-gray-400 text-xl">Latest company updates, partnerships, and financial announcements</p>
              </div>

              <div className="space-y-6">
                {news.map((item, index) => (
                  <div key={index} className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-lime-400/30 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.category === 'Earnings' ? 'bg-lime-400/20 text-lime-400' :
                          item.category === 'Partnership' ? 'bg-blue-400/20 text-blue-400' :
                          'bg-purple-400/20 text-purple-400'
                        }`}>
                          {item.category}
                        </span>
                        <span className="text-gray-400 text-sm">{item.date}</span>
                      </div>
                      <button className="text-lime-400 hover:text-lime-300 flex items-center space-x-1">
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm">Read More</span>
                      </button>
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>

              {/* Newsletter Signup */}
              <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-8 text-center">
                <h4 className="text-2xl font-bold text-white mb-4">Stay Updated</h4>
                <p className="text-gray-300 mb-6">Subscribe to receive the latest investor updates and financial news directly to your inbox.</p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-400"
                  />
                  <button className="bg-lime-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-lime-300 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'governance' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-lime-400 mb-4">Corporate Governance</h3>
                <p className="text-gray-400 text-xl">Committed to the highest standards of corporate governance and transparency</p>
              </div>

              {/* Board of Directors */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
                <h4 className="text-2xl font-bold text-white mb-6">Board of Directors</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-lime-400" />
                    </div>
                    <h5 className="text-lg font-semibold text-white mb-2">Dr. Amina Kone</h5>
                    <p className="text-lime-400 text-sm mb-2">Chairman & CEO</p>
                    <p className="text-gray-400 text-sm">Former Goldman Sachs MD, 15+ years fintech experience</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-lime-400" />
                    </div>
                    <h5 className="text-lg font-semibold text-white mb-2">James Mitchell</h5>
                    <p className="text-lime-400 text-sm mb-2">Independent Director</p>
                    <p className="text-gray-400 text-sm">Former PayPal Executive, blockchain technology expert</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-lime-400" />
                    </div>
                    <h5 className="text-lg font-semibold text-white mb-2">Sarah Okafor</h5>
                    <p className="text-lime-400 text-sm mb-2">Independent Director</p>
                    <p className="text-gray-400 text-sm">Former Bank of Africa CEO, regulatory compliance specialist</p>
                  </div>
                </div>
              </div>

              {/* Governance Policies */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-white mb-4">Governance Documents</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                      <span className="text-gray-300">Corporate Charter</span>
                      <Download className="w-4 h-4 text-lime-400 cursor-pointer" />
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                      <span className="text-gray-300">Bylaws</span>
                      <Download className="w-4 h-4 text-lime-400 cursor-pointer" />
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                      <span className="text-gray-300">Code of Ethics</span>
                      <Download className="w-4 h-4 text-lime-400 cursor-pointer" />
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                      <span className="text-gray-300">Audit Committee Charter</span>
                      <Download className="w-4 h-4 text-lime-400 cursor-pointer" />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-white mb-4">ESG Commitment</h4>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-lime-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-white font-medium">Environmental Responsibility</p>
                        <p className="text-gray-400 text-sm">Carbon-neutral blockchain operations by 2026</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-lime-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-white font-medium">Social Impact</p>
                        <p className="text-gray-400 text-sm">Financial inclusion initiatives across Africa</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-lime-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-white font-medium">Governance Excellence</p>
                        <p className="text-gray-400 text-sm">Transparent reporting and ethical business practices</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact Investor Relations */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-lime-400 mb-8">Contact Investor Relations</h2>
          <p className="text-gray-400 text-xl mb-12">
            Have questions about our financial performance, investment opportunities, or corporate governance? 
            Our investor relations team is here to help.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-lime-400/10 border border-lime-400/30 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Investor Relations Team</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-lime-400" />
                  <a href="mailto:investors@tokpay.xyz" className="text-lime-400 hover:text-lime-300">investors@tokpay.xyz</a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-lime-400" />
                  <span className="text-gray-300">+260 211 123 4567</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Building className="w-5 h-5 text-lime-400 mt-1" />
                  <div className="text-gray-300">
                    <p>TokPay Inc. Investor Relations</p>
                    <p>Imboswa Road, Plot 774 Avondale</p>
                    <p>Lusaka, Zambia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
              <div className="space-y-3 text-left">
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-lime-400 py-2">
                  <span>SEC Filings Database</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-lime-400 py-2">
                  <span>Annual Reports Archive</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-lime-400 py-2">
                  <span>Earnings Call Transcripts</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-lime-400 py-2">
                  <span>Stock Price Alerts</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-lime-400 py-2">
                  <span>Analyst Coverage</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <Footer />
      </div>
      </section>
    </div>
  );
};

export default InvestorRelations;