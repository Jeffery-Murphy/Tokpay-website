import React from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Youtube,
  ExternalLink,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 pt-16 pb-8">
      <div className="grid md:grid-cols-4 gap-12 text-left mb-12">
        {/* Company */}
        <div>
          <div className="flex flex-row items-end mb-4">
            <img
              src="icons/tokpay.png"
              alt="Logo"
              className="h-8 w-auto cursor-pointer md:h-10 lg:h-8 xl:h-8"
              />
                <h1 className="text-xl">okpay</h1>
              </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Secure, lightning-fast crypto payments and digital-asset solutions
            for individuals and institutions worldwide.
          </p>
          <div className="flex space-x-4">
            {[
              { Icon: Linkedin, href: "" },
              { Icon: Twitter, href: "" },
              { Icon: Youtube, href: "" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-10 h-10 bg-gray-800 hover:bg-lime-400 rounded-full flex items-center justify-center transition-colors group"
              >
                <Icon className="w-5 h-5 text-gray-400 group-hover:text-black" />
              </a>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-semibold mb-6">Products</h4>
          <ul className="space-y-3 text-sm">
            {["Wallet", "Merchant Pay", "T-Bill"].map(
              (item) => (
                <li key={item}>
                  <a
                    href=""
                    className="text-gray-400 hover:text-lime-400 transition-colors flex items-center group"
                  >
                    {item}
                    <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-sm">
            {[
              "Cross-Border Payments",
            ].map((item) => (
              <li key={item}>
                <a
                  href=""
                  className="text-gray-400 hover:text-lime-400 transition-colors flex items-center group"
                >
                  {item}
                  <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-lime-400 mt-1 flex-shrink-0" />
              <div className="text-gray-400">
                Imboswa road, plot 774 Avondale, Lusaka Zambia.
              </div>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-lime-400 flex-shrink-0" />
              <a
                href="tel:+442039475200"
                className="text-gray-400 hover:text-lime-400 transition-colors"
              >
                +260 772 395 052
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-lime-400 flex-shrink-0" />
              <a
                href="mailto:info@tokpay.com"
                className="text-gray-400 hover:text-lime-400 transition-colors"
              >
                info@tokpay.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 pt-8 flex flex-col lg:flex-row items-center justify-between text-sm text-gray-500 space-y-4 lg:space-y-0">
  <span>© {new Date().getFullYear()} TokPay. All rights reserved.</span>
  <div className="flex flex-wrap gap-6">
    <a
      href="/privacy-policy"
      className="hover:text-lime-400 transition-colors"
    >
      Privacy Policy
    </a>
    <a
      href="/terms-conditions"
      className="hover:text-lime-400 transition-colors"
    >
      Terms and Conditions
    </a>
  </div>
</div>

    </footer>
  )
}

export default Footer