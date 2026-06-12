"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isBlue, setIsBlue] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const banner = document.querySelector('[class*="mainbanner"]');
      
      if (banner) {
        const bannerBottom = banner.getBoundingClientRect().bottom;
        if (bannerBottom <= 100) { 
          setIsBlue(true);
        } else {
          setIsBlue(false);
        }
      } else {
        if (window.scrollY > 20) {
          setIsBlue(true);
        } else {
          setIsBlue(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isBlue ? "navbar-blue" : ""} ${isMenuOpen ? "navbar-mobile-active" : ""}`}>
      <div className="logo">
        <img src="/uploads/ald-logo.png" alt="Website logo" />
      </div>

      <div className="nav-links">
        <a href="/home" onClick={() => setIsMenuOpen(false)}>HOME</a>
        <a href="/about" onClick={() => setIsMenuOpen(false)}>ABOUT US</a>
        <a href="/singapore" onClick={() => setIsMenuOpen(false)}>SINGAPORE</a>
        <a href="/ourpartners" onClick={() => setIsMenuOpen(false)}>OUR PARTNERS</a>
        <a href="/contactus" onClick={() => setIsMenuOpen(false)}>CONTACT US</a>
      </div>

      <button 
        className="mobile-menu-toggle" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X size={28} color="#D9D9D9" /> : <Menu size={28} color="#D9D9D9" />}
      </button>
    </nav>
  );
}
