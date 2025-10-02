"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        // scrolling down → hide
        setShowHeader(false);
      } else {
        // scrolling up → show
        setShowHeader(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full flex items-center justify-between py-4 px-6 bg-white-1100 z-50 shadow transition-transform duration-500 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Logo */}
      <Link href="#">
        <img src="/images/brand.png" alt="Logo" className="h-10 lg:h-auto" />
      </Link>

      {/* Desktop Nav */}
      <ol className="hidden md:flex items-center gap-2.5">
        {["About", "How It Works", "Team", "Pricing", "Contact"].map(
          (item, i) => (
            <li key={i}>
              <Link
                href="#"
                className="font-inter-display font-normal text-[15px] text-black-1100 hover:text-yellow-1100 hover:font-medium transition"
              >
                {item}
              </Link>
            </li>
          )
        )}
      </ol>

      {/* CTA */}
      <button className="cursor-pointer bg2 p-[3px] rounded">
        <Link
          href="#"
          className="hidden md:flex hover:bg-yellow-1200 px-8 h-[46px] bg-white-1100 items-center justify-center"
        >
          Book a demo
        </Link>
      </button>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="w-6 h-[2px] bg-black"></span>
        <span className="w-6 h-[2px] bg-black"></span>
        <span className="w-6 h-[2px] bg-black"></span>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg p-6 flex flex-col gap-4 md:hidden">
          {["About", "How It Works", "Team", "Pricing", "Contact"].map(
            (item, i) => (
              <Link
                key={i}
                href="#"
                className="font-inter-display font-normal text-[15px] text-black-1100 hover:text-yellow-1100 hover:font-medium"
              >
                {item}
              </Link>
            )
          )}
          <button className="bg2 rounded p-[3px] cursor-pointer">
            <Link
              href="#"
              className="bg-white-1100 hover:bg-yellow-1200 px-8 h-[46px] flex items-center justify-center"
            >
              Book a demo
            </Link>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
