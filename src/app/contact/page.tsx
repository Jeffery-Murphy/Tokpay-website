"use client";
import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Youtube,
  ExternalLink,
  Send,
  User,
  MessageCircle
} from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import SvgSqaureBoxes from "@/components/svg-sqaure-boxes";
import Footer from "@/components/footer";

const Contact = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<any>(null);

  const handleChange = (e:any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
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
            Contact
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get in touch with our team. We're here to answer any questions you may have.
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
              
              {submitStatus === "success" && (
                <div className="bg-lime-400/10 border border-lime-400/30 text-lime-400 p-4 rounded-lg mb-6">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}
              
              {submitStatus === "error" && (
                <div className="bg-red-400/10 border border-red-400/30 text-red-400 p-4 rounded-lg mb-6">
                  There was an error sending your message. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-500" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-500" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageCircle className="h-5 w-5 text-gray-500" />
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-lime-400 text-black py-3 px-6 rounded-lg font-medium hover:bg-lime-300 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Get in touch</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-lime-400 mb-4">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-lime-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Address</p>
                        <p className="text-gray-400">
                          Imboswa road, plot 774 Avondale,<br />
                          Lusaka Zambia.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Phone className="w-6 h-6 text-lime-400 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Phone</p>
                        <a
                          href="tel:+442039475200"
                          className="text-gray-400 hover:text-lime-400 transition-colors"
                        >
                          +260 772 395 052
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Mail className="w-6 h-6 text-lime-400 flex-shrink-0" />
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <a
                          href="mailto:info@tokpay.com"
                          className="text-gray-400 hover:text-lime-400 transition-colors"
                        >
                          info@tokpay.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-lime-400 mb-4">Office Hours</h3>
                  <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                    <p className="text-white font-medium">Monday - Friday</p>
                    <p className="text-gray-400">9:00 AM - 6:00 PM GMT</p>
                    <p className="text-white font-medium mt-3">Weekends</p>
                    <p className="text-gray-400">Emergency support only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl lg:text-5xl uppercase font-bold mb-16 text-center">
            Frequently Asked Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  How quickly do you respond to inquiries?
                </h3>
                <p className="text-gray-400">
                  We typically respond to all inquiries within 24 hours during business days. 
                  For urgent matters, please call our support line.
                </p>
              </div>

              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Do you offer support for technical issues?
                </h3>
                <p className="text-gray-400">
                  Yes, our technical support team is available to help with any platform 
                  issues or questions you may have about our services.
                </p>
              </div>

              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Can I schedule a demo of your services?
                </h3>
                <p className="text-gray-400">
                  Absolutely! We'd be happy to provide a personalized demo. Please mention 
                  your interest in a demo in your message.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  What information should I include in my message?
                </h3>
                <p className="text-gray-400">
                  Please include your name, contact information, and a detailed description 
                  of your inquiry so we can assist you effectively.
                </p>
              </div>

              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Do you have partnerships or affiliate programs?
                </h3>
                <p className="text-gray-400">
                  Yes, we offer various partnership opportunities. Please specify your 
                  interest in partnerships when you contact us.
                </p>
              </div>

              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Is there a different contact for press inquiries?
                </h3>
                <p className="text-gray-400">
                  Press inquiries should be directed to our PR team at press@tokpay.com. 
                  We'll respond to media requests promptly.
                </p>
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

export default Contact;