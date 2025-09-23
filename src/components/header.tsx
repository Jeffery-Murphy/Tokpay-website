"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const pathname = usePathname();          // current browser path
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /**
   * NavLink highlights & underlines when pathname matches href
   */
  const NavLink = ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => {
    const isActive = pathname === href;

    return (
      <Link
        href={href}
        onClick={() => setIsMenuOpen(false)}
        className={`transition-colors duration-300 text-[14px] 
          ${isActive
            ? "text-lime-400 underline underline-offset-4 decoration-lime-400"
            : "text-white hover:text-lime-400"
          }`}
      >
        {children}
      </Link>
    );
  };

  return (
    <div className="overflow-x-hidden relative">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "backdrop-blur-lg bg-black/20" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <Link href={"/"} className="flex flex-row items-end">
            <img
              src="icons/tokpay.png"
              alt="Logo"
              className="h-8 w-auto cursor-pointer md:h-10 lg:h-8 xl:h-8"
              />
                <h1 className="text-xl">okpay</h1>
              </Link>

            {/* Desktop Links */}
            <div className="flex items-center space-x-12">
              <div className="hidden lg:flex space-x-8 text-[10px]">
                <NavLink href="/product">Products & Services</NavLink>
                <NavLink href="/about">About</NavLink>
                {/* <NavLink href="/investors">Investor Relations</NavLink> */}
                <NavLink href="/contact">Contact</NavLink>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-start space-y-6 bg-gradient-to-br from-lime-500/30 via-green-500/20 to-transparent px-4 pt-24 font-medium backdrop-blur-md transition-all">
          <div className="absolute top-4 left-6">
            <div className="flex flex-row items-end">
            <img
              src="icons/tokpay.png"
              alt="Logo"
              onClick={() => router.push("/")}
              className="h-8 w-auto cursor-pointer md:h-10 lg:h-8 xl:h-8"
              />
                <h1 className="text-xl">okpay</h1>
              </div>
            <div className="space-y-12 mt-8">
              <div className="flex flex-col space-y-4 text-[14px]">
                <NavLink href="/product">Products & Services</NavLink>
                <NavLink href="/about">About</NavLink>
                <NavLink href="/investors">Investor Relations</NavLink>
                <NavLink href="/contact">Contact</NavLink>
              </div>
            </div>
          </div>
          <button
            className="absolute top-4 right-6 text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={28} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
