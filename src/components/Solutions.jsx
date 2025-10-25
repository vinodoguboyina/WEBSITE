import React, { useState, useEffect, useRef } from 'react';

import iiotmachine from "../assets/solutions/iiotmachine.jpg";
import processplanning from "../assets/solutions/processplanning.jpg";
import oee from "../assets/solutions/oee.jpg";
import energy from "../assets/solutions/energy.jpg";
import welding from "../assets/solutions/welding.jpg";
import rfid from "../assets/solutions/rfid.png";
import document from "../assets/solutions/document.png";
import logistics from "../assets/solutions/logistics.jpg";
import inspection from "../assets/solutions/inspection.png";
import jobcard from "../assets/solutions/jobcard.jpg";
import qms from "../assets/solutions/qms.jpg";
import spc1 from "../assets/solutions/spc1.jpg";

const Solutions = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  const solutions = [
    {
      title: 'IIoT Machine Maintenance Solution',
      description: 'M2M connectivity for real-time machine monitoring, spare part management, alarm tracking, and automated email alerts for maintenance teams.',
      image: iiotmachine,
      features: ['Real-time Monitoring', 'Spare Part Management', 'Alarm Tracking', 'Email Alerts']
    },
    {
      title: 'Process Planning & Machine Scheduling',
      description: 'Optimize production schedules with process visualization, capacity planning, and dynamic risk mitigation for effective machine utilization.',
      image:  processplanning,
      features: ['Process Visualization', 'Capacity Planning', 'PDC Derivation', 'Risk Mitigation']
    },
    {
      title: 'OEE & Process Monitoring',
      description: 'Real-time production monitoring and OEE tracking for availability, performance, and quality metrics at machine and plant level.',
      image: oee,
      features: ['OEE Metrics', 'Trend Analysis', 'Shift Reports', 'Machine Performance']
    },
    {
      title: 'Energy Monitoring Solution',
      description: 'Real-time energy tracking with edge gateway integration, cost analysis, and automated reporting for shop-floor machines and equipment.',
      image: energy,
      features: ['Real-time Tracking', 'Cost Analysis', 'CT Integration', 'Consumption Reports']
    },
    {
      title: 'Welding Machine Monitoring',
      description: 'Industry 4.0 solution for real-time welding data acquisition, machine scheduling, centralized analysis, and performance optimization.',
      image: welding,
      features: ['Real-time Data', 'Welder Scheduling', 'Performance Graphs', 'Automated Alerts']
    },
    {
      title: 'RFID Inventory Management',
      description: 'Passive UHF RFID-based system for real-time tracking, accurate stock counts, tool request management, and warehouse optimization.',
      image: rfid,
      features: ['RFID Integration', 'Real-time Dashboard', 'Tool Requests', 'Mobile Scanners']
    },
    {
      title: 'Document Management System',
      description: 'Web-based platform for engineering document management with version control, validity tracking, approval workflows, and compliance alerts.',
      image: document,
      features: ['Version Control', 'Validity Tracking', 'Approval Workflow', 'Upload Notifications']
    },
    {
      title: 'Inbound Logistics Management',
      description: 'AI-powered route optimization with real-time GPS tracking, automated trip sheets, mobile driver app, and geofencing capabilities.',
      image: logistics,
      features: ['Route Optimization', 'GPS Tracking', 'Mobile App', 'Automated Processing']
    },
    {
      title: 'Production Efficiency & Performance Tracking',
      description: 'Digitize job card entry with real-time tracking, duplicate detection, automated efficiency calculations, and comprehensive analytics.',
      image: jobcard,
      features: ['Digital Job Cards', 'Duplicate Detection', 'Efficiency Calculation', 'Performance Analytics']
    },
    {
      title: 'INDIQ 4.0 Advanced - SPC Solution',
      description: 'Statistical Process Control with Bluetooth instrument integration, real-time SPC calculations, control charts, and automated result generation.',
      image: spc1,
      features: ['SPC Calculations', 'BLE Integration', 'Control Charts', 'Auto Pass/Fail']
    },
    {
      title: 'Tablet Application for Quality Inspection',
      description: 'Mobile inspection app with BLE-enabled device integration, automatic data recording, calibration logs, and PDF export capabilities.',
      image: inspection,
      features: ['BLE Devices', 'Auto Recording', 'Calibration Logs', 'PDF Export']
    },
    {
      title: 'Quality Management System (QMS)',
      description: 'Automated GD&T/PMI extraction, Bill of Characteristics generation, real-time SPC, calibration management, and customizable reporting.',
      image: qms,
      features: ['GD&T Extraction', 'BoC Generation', 'Real-time SPC', 'Calibration Management']
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="solutions" style={{
      padding: 'clamp(4rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem)',
      background: 'linear-gradient(180deg, rgba(26, 31, 58, 0.8) 0%, rgba(10, 14, 39, 0.9) 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        opacity: 0.5,
        animation: 'gridMove 20s linear infinite'
      }}></div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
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
            Our Industry 4.0 Solutions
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
            Comprehensive software portfolio designed to transform your manufacturing operations and drive digital excellence
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(1.5rem, 4vw, 2.5rem)',
          justifyContent: 'center'
        }}>
          {solutions.map((solution, idx) => (
            <div 
              key={idx}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                position: 'relative',
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)',
                border: hoveredCard === idx ? '1px solid rgba(0, 212, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${idx * 0.1}s`,
                boxShadow: hoveredCard === idx ? '0 20px 60px rgba(0, 102, 255, 0.3)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}>
              <div style={{
                position: 'relative',
                height: 'clamp(220px, 32vw, 280px)',
                overflow: 'hidden',
                backgroundColor: 'rgba(0, 0, 0, 0.1)'
              }}>
                <img 
                  src={solution.image} 
                  alt={solution.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    transform: hoveredCard === idx ? 'scale(1.08)' : 'scale(1)',
                    transition: 'transform 0.6s ease',
                    display: 'block',
                    imageRendering: '-webkit-optimize-contrast',
                    filter: hoveredCard === idx ? 'brightness(1.1) contrast(1.05)' : 'brightness(1.05) contrast(1.02)',
                    backfaceVisibility: 'hidden',
                    WebkitFontSmoothing: 'antialiased'
                  }}
                  loading="lazy"
                  decoding="async"
                />
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.05) 0%, rgba(10, 14, 39, 0.4) 100%)',
                  pointerEvents: 'none'
                }}></div>
              </div>

              <div style={{
                padding: 'clamp(1.5rem, 4vw, 2rem)',
                flex: 1,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <h3 style={{
                  fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                  fontWeight: '700',
                  marginBottom: '1rem',
                  color: '#fff',
                  lineHeight: '1.3'
                }}>
                  {solution.title}
                </h3>
                
                <p style={{
                  fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)',
                  lineHeight: '1.7',
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginBottom: '1.5rem',
                  flex: 1
                }}>
                  {solution.description}
                </p>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'clamp(0.4rem, 1.5vw, 0.5rem)',
                  marginBottom: '1.5rem'
                }}>
                  {solution.features.map((feature, fIdx) => (
                    <span key={fIdx} style={{
                      padding: 'clamp(0.4rem, 1.5vw, 0.5rem) clamp(0.8rem, 2vw, 1rem)',
                      background: 'rgba(0, 212, 255, 0.1)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                      borderRadius: '20px',
                      fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                      color: '#00d4ff'
                    }}>
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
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

export default Solutions;