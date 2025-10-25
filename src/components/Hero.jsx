import React, { useState, useEffect } from "react";

// Import local images
import oeeHero from "../assets/hero/oeehero.jpg";
import zeroHero from "../assets/hero/zerohero.jpg";
import predictiveHero from "../assets/hero/predictivehero.jpg";
import digitalHero1 from "../assets/hero/digitalhero1.jpg";
import aerospaceHero1 from "../assets/hero/aerospacehero1.jpg";
import m2mHero1 from "../assets/hero/m2mhero1.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: (
        <>
          Reduce <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>Production Costs</span> by 30%
        </>
      ),
      subtitle: (
        <>
          Real-time <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>OEE Monitoring</span> & Energy Optimization Solutions
        </>
      ),
      image: oeeHero,
      titleAnimation: "slideInDown",
      subtitleAnimation: "fadeInUp",
    },
    {
      title: (
        <>
          Eliminate <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>Manual Data Entry</span>
        </>
      ),
      subtitle: (
        <>
          Automated <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>M2M Connectivity</span> & IIoT Integration Saves Time
        </>
      ),
      image: m2mHero1,
      titleAnimation: "slideInLeft",
      subtitleAnimation: "slideInRight",
    },
    {
      title: (
        <>
          Zero <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>Quality Defects</span>
        </>
      ),
      subtitle: (
        <>
          <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>AI-Powered</span> Statistical Process Control with Smart Sensors
        </>
      ),
      image: zeroHero,
      titleAnimation: "zoomIn",
      subtitleAnimation: "bounceIn",
    },
    {
      title: (
        <>
          Increase <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>Machine Uptime</span> by 40%
        </>
      ),
      subtitle: (
        <>
          <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>Predictive Maintenance</span> with Real-Time Alerts and Analytics
        </>
      ),
      image: predictiveHero,
      titleAnimation: "fadeInRight",
      subtitleAnimation: "slideInUp",
    },
    {
      title: (
        <>
          Complete <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>Digital Transformation</span>
        </>
      ),
      subtitle: (
        <>
          From Manual to Fully <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>Automated Smart Factory</span> Operations
        </>
      ),
      image: digitalHero1,
      titleAnimation: "rotateIn",
      subtitleAnimation: "fadeInLeft",
    },
    {
      title: (
        <>
          <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 4px 15px rgba(0,0,0,0.9)" }}>ROI</span> Within 6 Months
        </>
      ),
      subtitle: (
        <>
          <span style={{ color: "#00d4ff", fontWeight: "bold", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>Industry 4.0</span> Trusted by Automotive and Aerospace Sectors
        </>
      ),
      image: aerospaceHero1,
      titleAnimation: "flipInX",
      subtitleAnimation: "zoomIn",
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (section) => {
    if (section === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(section);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // CSS Keyframes for animations
  const animationStyles = `
    @keyframes slideInDown {
      from { opacity: 0; transform: translateY(-60px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(60px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-80px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(80px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes zoomIn {
      from { opacity: 0; transform: scale(0.6); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes bounceIn {
      0% { opacity: 0; transform: scale(0.4); }
      50% { opacity: 1; transform: scale(1.15); }
      75% { transform: scale(0.95); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes fadeInRight {
      from { opacity: 0; transform: translateX(60px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInUp {
      from { opacity: 0; transform: translateY(80px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes rotateIn {
      from { opacity: 0; transform: rotate(-10deg) scale(0.8); }
      to { opacity: 1; transform: rotate(0) scale(1); }
    }
    @keyframes fadeInLeft {
      from { opacity: 0; transform: translateX(-60px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes flipInX {
      from { opacity: 0; transform: perspective(400px) rotateX(90deg); }
      to { opacity: 1; transform: perspective(400px) rotateX(0); }
    }
  `;

  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "550px",
        overflow: "hidden",
      }}
    >
      {/* Inject animation styles */}
      <style>{animationStyles}</style>

      {/* Navbar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0.8rem 1.5rem",
          background: scrollY > 50 ? "rgba(10,14,39,0.9)" : "transparent",
          borderBottom:
            scrollY > 50 ? "1px solid rgba(255,255,255,0.1)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontSize: "clamp(1.3rem, 5vw, 2rem)",
              fontWeight: "700",
              background: "linear-gradient(135deg, #00d4ff, #0066ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            LSTRGINOTECH
          </div>

          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {["Home", "Solutions","About", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                style={{
                  color: "#fff",
                  background: "none",
                  border: "none",
                  fontSize: "clamp(0.9rem, 3vw, 1rem)",
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Background Image */}
      <img
        src={slides[currentSlide].image}
        alt="Hero slide"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 1,
          transition: "opacity 0.5s ease-in-out",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,102,255,0.4))", // Slightly darker overlay
          zIndex: 1,
        }}
      ></div>

      {/* Text Overlay */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          padding: "0 1.5rem",
        }}
      >
        <h1
          key={`title-${currentSlide}`}
          style={{
            fontSize: "clamp(2.2rem, 6.5vw, 5.5rem)",
            fontWeight: "900",
            marginBottom: "1.5rem",
            textShadow: "0 6px 25px rgba(0,0,0,0.95)",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
            animation: `${slides[currentSlide].titleAnimation} 0.7s ease-out`,
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {slides[currentSlide].title}
        </h1>
        <p
          key={`subtitle-${currentSlide}`}
          style={{
            fontSize: "clamp(1.1rem, 3.2vw, 2.2rem)",
            fontWeight: "400",
            textShadow: "0 3px 18px rgba(0,0,0,0.85)",
            lineHeight: "1.5",
            maxWidth: "950px",
            animation: `${slides[currentSlide].subtitleAnimation} 0.7s ease-out 0.3s`,
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {slides[currentSlide].subtitle}
        </p>
      </div>

      {/* Navigation Dots */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "0.8rem",
          zIndex: 3,
        }}
      >
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrentSlide(i)}
            style={{
              width: currentSlide === i ? "35px" : "10px",
              height: "10px",
              borderRadius: "5px",
              background:
                currentSlide === i
                  ? "linear-gradient(90deg,#00d4ff,#0066ff)"
                  : "rgba(255,255,255,0.4)",
              cursor: "pointer",
              transition: "width 0.3s ease",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Hero;