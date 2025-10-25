import React, { useState, useEffect, useRef } from 'react';
import { Factory, TrendingUp, Zap, Wrench } from 'lucide-react';
import production1 from "../assets/industrys/production1.jpg";
import smart from "../assets/industrys/smart.jpg";
import quality1 from "../assets/industrys/quality1.jpg";
import predictive from "../assets/industrys/predictive.jpg";

const IndustryFocus = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef(null);

  const industries = [
    {
      icon: <TrendingUp size={36} />,
      title: 'Production Optimization',
      description: 'Maximize efficiency and reduce costs with real-time OEE monitoring, energy optimization, and automated process control',
      image: production1,
      benefits: [
        'Real-time OEE Tracking & Analytics',
        'Energy Consumption Monitoring',
        'Process Planning & Scheduling',
        '30% Reduction in Production Costs'
      ]
    },
    {
      icon: <Factory size={36} />,
      title: 'Smart Manufacturing',
      description: 'Eliminate manual data entry with automated M2M connectivity, IIoT integration, and seamless machine-to-machine communication',
      image: smart,
      benefits: [
        'Automated M2M Connectivity',
        'IIoT Machine Integration',
        'Real-time Data Acquisition',
        'Zero Manual Data Entry'
      ]
    },
    {
      icon: <Zap size={36} />,
      title: 'Quality Excellence',
      description: 'Achieve zero defects with AI-powered Statistical Process Control, automated inspection, and real-time quality monitoring',
      image: quality1,
      benefits: [
        'AI-Powered SPC Analysis',
        'Automated Quality Inspection',
        'BLE-Enabled Smart Sensors',
        'Zero Quality Defects Target'
      ]
    },
    {
      icon: <Wrench size={36} />,
      title: 'Predictive Maintenance',
      description: 'Increase machine uptime by 40% with predictive maintenance, real-time alerts, spare part management, and proactive scheduling',
      image: predictive,
      benefits: [
        'Predictive Analytics & Alerts',
        'Spare Part Management System',
        'Real-time Machine Monitoring',
        '40% Increase in Uptime'
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % industries.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} style={{
      padding: 'clamp(4rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem)',
      background: 'linear-gradient(180deg, rgba(10, 14, 39, 0.9) 0%, rgba(26, 31, 58, 0.8) 100%)',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh'
    }}>
      {/* Animated Particles */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden'
      }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: 'rgba(0, 212, 255, 0.5)',
            borderRadius: '50%',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `particle ${5 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}></div>
        ))}
      </div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(3rem, 8vw, 5rem)',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1s ease'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            fontWeight: '800',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Transform Your Manufacturing Operations
          </h2>
          <div style={{
            width: 'clamp(80px, 15vw, 100px)',
            height: '4px',
            background: 'linear-gradient(90deg, #00d4ff, #0066ff)',
            margin: '0 auto 2rem',
            borderRadius: '2px'
          }}></div>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.3rem)',
            color: 'rgba(255, 255, 255, 0.8)',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.8',
            padding: '0 1rem'
          }}>
            Industry 4.0 solutions delivering measurable ROI within 6 months - trusted by automotive and aerospace leaders
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(0.5rem, 2vw, 1rem)',
          marginBottom: 'clamp(2rem, 5vw, 3rem)',
          flexWrap: 'wrap',
          padding: '0 1rem'
        }}>
          {industries.map((industry, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              style={{
                padding: 'clamp(0.8rem, 2vw, 1rem) clamp(1.2rem, 3vw, 2rem)',
                background: activeTab === idx 
                  ? 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)' 
                  : 'rgba(0, 212, 255, 0.1)',
                border: activeTab === idx ? 'none' : '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '50px',
                color: '#fff',
                fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(0.5rem, 1.5vw, 0.8rem)',
                transition: 'all 0.4s ease',
                boxShadow: activeTab === idx ? '0 10px 30px rgba(0, 102, 255, 0.4)' : 'none',
                transform: activeTab === idx ? 'scale(1.05)' : 'scale(1)',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== idx) {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== idx) {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                }
              }}>
              <span style={{ display: 'flex', alignItems: 'center' }}>
                {industry.icon}
              </span>
              <span style={{ display: window.innerWidth < 640 ? 'none' : 'inline' }}>
                {industry.title}
              </span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: 'clamp(2rem, 5vw, 3rem)',
          alignItems: 'center'
        }}>
          {/* Image Section */}
          <div style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            height: 'clamp(300px, 60vw, 500px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
            transition: 'all 1s ease',
            backgroundColor: 'rgba(0, 0, 0, 0.1)'
          }}>
            <img 
              src={industries[activeTab].image} 
              alt={industries[activeTab].title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
                imageRendering: 'crisp-edges',
                filter: 'brightness(1.15) contrast(1.1) saturate(1.1)',
                backfaceVisibility: 'hidden',
                WebkitFontSmoothing: 'antialiased',
                animation: 'zoomSlow 20s ease-in-out infinite alternate'
              }}
              loading="eager"
              decoding="sync"
            />
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.15) 0%, rgba(0, 0, 0, 0.25) 100%)',
              pointerEvents: 'none'
            }}></div>
          </div>

          {/* Text Content */}
          <div style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
            transition: 'all 1s ease',
            padding: '0 1rem'
          }}>
            <h3 style={{
              fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
              fontWeight: '800',
              marginBottom: '1.5rem',
              color: '#fff',
              lineHeight: '1.2'
            }}>
              {industries[activeTab].title}
            </h3>
            
            <p style={{
              fontSize: 'clamp(1rem, 3vw, 1.2rem)',
              lineHeight: '1.8',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '2rem'
            }}>
              {industries[activeTab].description}
            </p>

            <div style={{
              marginBottom: '2rem'
            }}>
              <h4 style={{
                fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
                fontWeight: '700',
                color: '#00d4ff',
                marginBottom: '1.5rem'
              }}>
                Key Benefits:
              </h4>
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {industries[activeTab].benefits.map((benefit, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: 'clamp(0.8rem, 2vw, 1rem)',
                    background: 'rgba(0, 212, 255, 0.05)',
                    borderLeft: '3px solid #00d4ff',
                    borderRadius: '5px',
                    opacity: 0,
                    animation: `slideInRight 0.5s ease forwards ${idx * 0.1}s`
                  }}>
                    <div style={{
                      width: '10px',
                      height: '10px',
                      background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)',
                      borderRadius: '50%',
                      flexShrink: 0
                    }}></div>
                    <span style={{
                      fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
                      color: 'rgba(255, 255, 255, 0.9)'
                    }}>
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        @keyframes zoomSlow {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.1);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes floatIcon {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0);
          }
          50% {
            transform: translate(-50%, -50%) translateY(-10px);
          }
        }

        @media (max-width: 768px) {
          section {
            padding: 3rem 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default IndustryFocus;