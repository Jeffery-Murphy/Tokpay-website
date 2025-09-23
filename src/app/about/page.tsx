"use client";
import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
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
  Zap,
  Eye,
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Youtube,
  ExternalLink,
  Calendar,
  Target,
  Gem,
  HeartHandshake,
  Scale,
  Globe,
  Building2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Code2,
  Lightbulb,
  HandCoins
} from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import SvgSqaureBoxes from "@/components/svg-sqaure-boxes";
import Footer from "@/components/footer";

const About = () => {
  const router = useRouter();


  // Team data
  const teamMembers = [
    {
      name: "Alex Reynolds",
      role: "CEO & Founder",
      bio: "Former Goldman Sachs MD with 15+ years in fintech and blockchain.",
      image: "/team/ceo.jpg"
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      bio: "Ex-Google engineer specializing in blockchain infrastructure and security.",
      image: "/team/cto.jpg"
    },
    {
      name: "Michael Okonjo",
      role: "Chief Compliance Officer",
      bio: "Regulatory expert with deep experience in international finance law.",
      image: "/team/compliance.jpg"
    },
    {
      name: "Elena Rodriguez",
      role: "Head of Product",
      bio: "Product visionary with track record of building successful fintech platforms.",
      image: "/team/product.jpg"
    }
  ];

  // Timeline data
  const timelineData = [
    {
      year: "",
      title: "Transparency",
      description: ""
    },
    {
      year: "",
      title: "Security",
      description: ""
    },
    {
      year: "",
      title: "Global Access",
      description: ""
    },
    {
      year: "",
      title: "Excellence",
      description: ""
    },
    {
      year: "",
      title: "Trust",
      description: ""
    }
  ];

  // Values data
  const values = [
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Transparency",
      description: "We believe in open communication and clear operations."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security",
      description: "Protecting our clients' assets and data is our highest priority."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Access",
      description: "Financial services should be borderless and accessible to all."
    },
    {
      icon: <Gem className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for exceptional quality in everything we do."
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Trust",
      description: "Building lasting relationships based on integrity and reliability."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Innovation",
      description: "Continuously pushing boundaries to deliver cutting-edge solutions."
    }
  ];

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
            About
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're building the future of borderless finance by bridging traditional 
            banking with blockchain technology.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl uppercase font-bold mb-8">
                Our Story
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                TokPay was founded in 2021 by a team of fintech veterans and blockchain 
                experts who recognized the growing need for a secure, compliant bridge 
                between traditional finance and the emerging digital asset ecosystem.
              </p>

              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                Frustrated by the fragmentation, high costs, and regulatory uncertainty 
                in cross-border payments and digital asset management, we set out to 
                create a unified platform that would make global finance accessible to 
                everyone—individuals, businesses, and institutions alike.
              </p>

              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Target className="w-6 h-6 text-lime-400 mr-2" />
                  <span className="text-white font-medium">Mission</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-6 h-6 text-lime-400 mr-2" />
                  <span className="text-white font-medium">Vision</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-6 h-6 text-lime-400 mr-2" />
                  <span className="text-white font-medium">Values</span>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center">
              {/* 3D Visualization */}
              <div className="relative w-96 h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/30 to-green-400/30 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute inset-8 border-4 border-lime-400/40 rounded-full bg-gray-900/50 flex items-center justify-center">
                  <Building2 className="w-32 h-32 text-lime-400" />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-18 h-18 bg-lime-400/20 rounded-full flex items-center justify-center animate-bounce delay-300">
                  <Lightbulb className="w-8 h-8 text-lime-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-green-400/20 rounded-full flex items-center justify-center animate-bounce delay-700">
                  <HandCoins className="w-16 h-16 text-green-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
              <div className="w-14 h-14 bg-lime-400/10 rounded-full flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-lime-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 mb-6">
                To democratize access to global financial services by building 
                secure, compliant bridges between traditional finance and blockchain technology.
              </p>
              <ul className="space-y-3">
                {[
                  "Make cross-border payments instant and affordable",
                  "Provide secure access to digital asset investments",
                  "Ensure regulatory compliance across all jurisdictions",
                  "Maintain the highest standards of security and privacy"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-lime-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
              <div className="w-14 h-14 bg-lime-400/10 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-lime-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 mb-6">
                We envision a world where financial borders cease to exist, and 
                anyone can securely move and grow their wealth regardless of location.
              </p>
              <ul className="space-y-3">
                {[
                  "A truly global financial ecosystem without barriers",
                  "Seamless integration between fiat and digital assets",
                  "Financial services accessible to the unbanked and underbanked",
                  "Transparent, efficient, and equitable financial infrastructure"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-lime-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* Values Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl lg:text-5xl uppercase font-bold mb-4 text-center">
            Our Values
          </h2>
          <p className="text-gray-400 text-xl text-center max-w-3xl mx-auto mb-16">
            These core principles guide everything we do at TokPay, from product 
            development to customer service.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-lime-400/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-lime-400/10 rounded-full flex items-center justify-center mb-6 text-lime-400">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <Footer />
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

export default About;