"use client"
import React, { useState, useEffect } from 'react';
import { 
  Send, Coins, TrendingUp, Wallet, Shield, Zap, Globe, Users, 
  ArrowRight, CheckCircle, Star, Clock, DollarSign, CreditCard, 
  Smartphone, Building, Target, Award, Lock, Eye, PlayCircle,
  BarChart3, PieChart, Activity, Banknote, Calculator,
  Phone, Mail, ChevronRight, ExternalLink, MessageCircle
} from 'lucide-react';
import Footer from '@/components/footer';
import SvgSqaureBoxes from '@/components/svg-sqaure-boxes';
import Header from '@/components/header';

const ProductsServices = () => {
  const [activeProduct, setActiveProduct] = useState('cross-border');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 'cross-border',
      title: 'Cross-Border Payments',
      subtitle: 'Seamless International Money Transfers',
      icon: Send,
      color: 'lime',
      description: 'Send money across borders instantly with blockchain technology. Low fees, real-time tracking, and competitive exchange rates.',
      features: [
        'Instant transfers to 25+ countries',
        'Up to 80% lower fees than traditional banks',
        'Real-time tracking and notifications',
        'Competitive exchange rates',
        'Multi-currency support',
        'Regulatory compliance across all markets'
      ],
      benefits: [
        'Save time with instant transfers',
        'Reduce costs significantly',
        'Track transfers in real-time',
        'Send to mobile wallets or bank accounts'
      ]
    },
    {
      id: 'treasury-bills',
      title: 'Treasury Bill Investments',
      subtitle: 'Secure Government Bond Investments',
      icon: TrendingUp,
      color: 'green',
      description: 'Invest in government Treasury Bills with competitive returns. Secure, regulated investments backed by sovereign guarantees.',
      features: [
        'Multiple maturity periods (91, 182, 365 days)',
        'Competitive interest rates up to 12% p.a.',
        'Government-backed security',
        'Flexible investment amounts',
        'Automatic reinvestment options',
        'Tax-efficient structure'
      ],
      benefits: [
        'Guaranteed returns',
        'Low-risk investment',
        'Regular income stream',
        'Portfolio diversification'
      ]
    },
  ];

  const businessServices = [
    {
      title: 'Enterprise Payment Solutions',
      description: 'Streamline business payments with our API-first platform',
      icon: Building,
      features: ['Bulk payment processing', 'API integration', 'Multi-currency accounts', 'Compliance reporting']
    },
    {
      title: 'Merchant Services',
      description: 'Accept payments from customers worldwide',
      icon: CreditCard,
      features: ['Payment gateway', 'QR code payments', 'E-commerce integration', 'Settlement in multiple currencies']
    },
    {
      title: 'Treasury Management',
      description: 'Optimize cash flow and liquidity management',
      icon: BarChart3,
      features: ['Cash pooling', 'FX hedging', 'Liquidity forecasting', 'Investment advisory']
    },
    {
      title: 'White Label Solutions',
      description: 'Launch your own fintech platform with our infrastructure',
      icon: Award,
      features: ['Complete platform licensing', 'Customizable branding', 'Regulatory support', 'Technical integration']
    }
  ];

  const pricingPlans = [
    {
      name: 'Personal',
      price: 'Free',
      description: 'Perfect for individuals',
      features: [
        'Send up to $1,000/month',
        'Basic cryptocurrency trading',
        'Digital wallet access',
        'Standard customer support',
        'Mobile app access'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '$9.99/month',
      description: 'Enhanced features for power users',
      features: [
        'Send up to $10,000/month',
        'Advanced trading tools',
        'Treasury Bill investments',
        'Priority customer support',
        'Premium exchange rates',
        'Detailed analytics'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: 'Custom',
      description: 'Tailored solutions for businesses',
      features: [
        'Unlimited transaction limits',
        'API access',
        'Bulk payment processing',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options'
      ],
      popular: false
    }
  ];

  const ProductCard = ({ product, isActive, onClick }:any) => {
    const IconComponent = product.icon;
    const colorClasses = {
      lime: 'border-lime-400/30 bg-lime-400/10 text-lime-400',
      blue: 'border-blue-400/30 bg-blue-400/10 text-blue-400',
      green: 'border-green-400/30 bg-green-400/10 text-green-400',
      purple: 'border-purple-400/30 bg-purple-400/10 text-purple-400'
    };

    return (
      <button
        onClick={() => onClick(product.id)}
        className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${
          isActive 
            ? colorClasses[product.color]
            : 'border-gray-700 bg-gray-900/50 hover:border-gray-600'
        }`}
      >
        <div className="flex items-center space-x-4 mb-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            isActive ? `bg-${product.color}-400/20` : 'bg-gray-700'
          }`}>
            <IconComponent className={`w-6 h-6 ${
              isActive ? `text-${product.color}-400` : 'text-gray-400'
            }`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${isActive ? 'text-white' : 'text-gray-300'}`}>
              {product.title}
            </h3>
            <p className="text-gray-400 text-sm">{product.subtitle}</p>
          </div>
        </div>
        <ArrowRight className={`w-5 h-5 ml-auto transition-transform ${
          isActive ? 'rotate-90' : ''
        } ${isActive ? `text-${product.color}-400` : 'text-gray-500'}`} />
      </button>
    );
  };

  const activeProductData = products.find(p => p.id === activeProduct);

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
          <h1 className="text-5xl lg:text-6xl uppercase font-bold mb-6">
                 Financial Services Redefined
              </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Experience the future of finance with our comprehensive blockchain-based platform. 
            From instant cross-border payments.
              </p>
            
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Product Selection */}
            <div className="space-y-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isActive={activeProduct === product.id}
                  onClick={setActiveProduct}
                />
              ))}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-2">
              {activeProductData && (
                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 bg-${activeProductData.color}-400/20 rounded-xl flex items-center justify-center`}>
                      <activeProductData.icon className={`w-8 h-8 text-${activeProductData.color}-400`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{activeProductData.title}</h3>
                      <p className="text-gray-400">{activeProductData.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                    {activeProductData.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-4">Key Features</h4>
                      <ul className="space-y-3">
                        {activeProductData.features.map((feature, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <CheckCircle className={`w-5 h-5 text-${activeProductData.color}-400 mt-0.5 flex-shrink-0`} />
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-white mb-4">Benefits</h4>
                      <ul className="space-y-3">
                        {activeProductData.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <Star className={`w-5 h-5 text-${activeProductData.color}-400 mt-0.5 flex-shrink-0`} />
                            <span className="text-gray-300">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <button className={`bg-${activeProductData.color}-400 text-black px-5 py-[10px] rounded-full font-normal hover:opacity-90 transition-opacity flex items-center space-x-2`}>
                      <span>Get Started</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className={`border border-${activeProductData.color}-400 text-${activeProductData.color}-400 px-5 py-[10px] rounded-full font-normal hover:bg-${activeProductData.color}-400 hover:text-black transition-colors flex items-center space-x-2`}>
                      <PlayCircle className="w-5 h-5" />
                      <span>Watch Demo</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Business Services */}
      {/* <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Business Services</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Empower your business with our enterprise-grade financial infrastructure and solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {businessServices.map((service, index) => (
              <div key={index} className="bg-gray-900/50 border border-gray-700 rounded-xl p-8 hover:border-lime-400/30 transition-all duration-300 group">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-lime-400/20 rounded-lg flex items-center justify-center group-hover:bg-lime-400/30 transition-colors">
                    <service.icon className="w-6 h-6 text-lime-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 mb-4">{service.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-lime-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="text-lime-400 hover:text-lime-300 font-semibold flex items-center space-x-2 group-hover:translate-x-1 transition-transform">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Pricing Section */}
      {/* <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, no surprises.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`rounded-2xl p-8 border transition-all duration-300 hover:scale-105 ${
                plan.popular 
                  ? 'bg-lime-400/10 border-lime-400/30 shadow-lg shadow-lime-400/20' 
                  : 'bg-gray-900/50 border-gray-700'
              }`}>
                {plan.popular && (
                  <div className="bg-lime-400 text-black text-sm font-semibold px-3 py-1 rounded-full mb-4 inline-block">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-lime-400 mb-2">{plan.price}</div>
                <p className="text-gray-400 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-lime-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-lime-400 text-black hover:bg-lime-300'
                    : 'border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black'
                }`}>
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* How It Works */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl uppercase font-bold text-white mb-6">How It Works</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Get started with TokPay in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-lime-400">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Sign Up & Verify</h3>
              <p className="text-gray-400 leading-relaxed">
                Create your account in minutes with our streamlined KYC process. 
                Upload your documents and get verified quickly.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-lime-400">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Fund Your Account</h3>
              <p className="text-gray-400 leading-relaxed">
                Add money to your wallet using bank transfer, mobile money. Multiple funding options available.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-lime-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-lime-400">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Start Transacting</h3>
              <p className="text-gray-400 leading-relaxed">
                Send money, invest in Treasury Bills, 
                and manage your finances all from one platform.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-lime-400 text-black px-5 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-colors">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </section>

      {/* Customer Support */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl uppercase font-bold text-white mb-6">24/7 Customer Support</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Our dedicated support team is always here to help you with any questions or issues
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
              <MessageCircle className="w-10 h-10 text-lime-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Live Chat</h3>
              <p className="text-gray-400 text-sm mb-4">Get instant help through our live chat support</p>
              <button className="text-lime-400 hover:text-lime-300 font-semibold">Start Chat</button>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
              <Phone className="w-10 h-10 text-lime-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Phone Support</h3>
              <p className="text-gray-400 text-sm mb-4">Speak directly with our support specialists</p>
              <button className="text-lime-400 hover:text-lime-300 font-semibold">Call Now</button>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
              <Mail className="w-10 h-10 text-lime-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Email Support</h3>
              <p className="text-gray-400 text-sm mb-4">Send us your questions and get detailed responses</p>
              <button className="text-lime-400 hover:text-lime-300 font-semibold">Send Email</button>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 text-center hover:border-lime-400/30 transition-all duration-300">
              <ExternalLink className="w-10 h-10 text-lime-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Help Center</h3>
              <p className="text-gray-400 text-sm mb-4">Browse our comprehensive knowledge base</p>
              <button className="text-lime-400 hover:text-lime-300 font-semibold">Visit Help Center</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl uppercase font-bold text-white mb-6">
            Ready to Transform Your
            <span className="block text-lime-400">Financial Experience?</span>
          </h2>
          <p className="text-gray-400 text-xl mb-8 leading-relaxed">
            Start your journey toward seamless digital finance today. Be among the first to experience our revolutionary blockchain-based financial services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-lime-400 text-black px-5 py-[10px] rounded-full font-normal hover:bg-lime-300 transition-colors flex items-center justify-center space-x-2">
              <Smartphone className="w-5 h-5" />
              <span>Download App</span>
            </button>
            <button className="border border-lime-400 text-lime-400 px-5 py-[10px] rounded-full font-normal hover:bg-lime-400 hover:text-black transition-colors flex items-center justify-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Create Account</span>
            </button>
          </div>

          <div className="mt-12 flex justify-center space-x-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-lime-400" />
              <span>Bank-Grade Security</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-lime-400" />
              <span>Regulated Platform</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-lime-400" />
              <span>11+ Waitlist Users Who Trust TokPay</span>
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
    )
    }

    export default ProductsServices;