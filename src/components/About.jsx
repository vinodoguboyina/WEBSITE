import React, { useState, useEffect, useRef } from 'react';
import { 
  Code, 
  Cpu, 
  Database, 
  Cloud, 
  Smartphone, 
  Globe, 
  Zap, 
  Settings, 
  Wifi, 
  Brain,
  Layers,
  Monitor,
  Server,
  Radio,
  Cog,
  FileCode2,
  Boxes,
  Activity,
  Package,
  Rocket,
  Terminal,
  Workflow,
  Network,
  CircuitBoard,
  Waves,
  Microscope,
  Eye,
  Cable,
  Hammer,
  Ruler,
  Palette
} from 'lucide-react';
import content2Image from '../assets/about/content2.jpg';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const expertiseAreas = [
    { 
      title: 'Software Development & Web Technologies',
      icon: <Code size={40} />,
      color: '#00d4ff',
      skills: ['React, Vue, Angular', 'Node.js, Python, Java', 'FastAPI, Django, Express']
    },
    { 
      title: 'IIoT & Embedded Systems',
      icon: <Cpu size={40} />,
      color: '#0066ff',
      skills: ['NVIDIA Jetson, Raspberry Pi', 'Modbus, OPC UA, Profibus', 'MQTT, LoRaWAN, Sigfox']
    },
    { 
      title: 'Cloud & DevOps',
      icon: <Cloud size={40} />,
      color: '#00d4ff',
      skills: ['AWS, Azure, GCP', 'Docker, Kubernetes', 'CI/CD, Jenkins, Nginx']
    },
    { 
      title: 'AI & Machine Learning',
      icon: <Brain size={40} />,
      color: '#0066ff',
      skills: ['TensorFlow, PyTorch', 'Computer Vision, OCR', 'Data Analytics']
    }
  ];

  const technicalStack = [
    {
      category: 'Programming Languages',
      icon: Code,
      color: '#00d4ff',
      items: [
        { name: 'Python', icon: FileCode2 },
        { name: 'Java', icon: Code },
        { name: 'JavaScript', icon: FileCode2 },
        { name: 'C/C++', icon: Terminal },
        { name: 'C#', icon: Code },
        { name: 'TypeScript', icon: FileCode2 },
        { name: 'Kotlin', icon: Code },
        { name: 'PHP', icon: Code }
      ]
    },
    {
      category: 'Frontend Technologies',
      icon: Monitor,
      color: '#0066ff',
      items: [
        { name: 'React.js', icon: Boxes },
        { name: 'Vue.js', icon: Layers },
        { name: 'Next.js', icon: Rocket },
        { name: 'Angular', icon: Activity },
        { name: 'Tailwind CSS', icon: Palette },
        { name: 'Material-UI', icon: Package }
      ]
    },
    {
      category: 'Backend Frameworks',
      icon: Server,
      color: '#00d4ff',
      items: [
        { name: 'FastAPI', icon: Zap },
        { name: 'Node.js', icon: Globe },
        { name: 'Django', icon: Server },
        { name: 'Flask', icon: Activity },
        { name: 'Express.js', icon: Workflow },
        { name: 'Spring Boot', icon: Layers }
      ]
    },
    {
      category: 'Database Systems',
      icon: Database,
      color: '#0066ff',
      items: [
        { name: 'PostgreSQL', icon: Database },
        { name: 'MySQL', icon: Database },
        { name: 'MongoDB', icon: Database },
        { name: 'SQLite', icon: Package },
        { name: 'Firebase', icon: Zap }
      ]
    },
    {
      category: 'Cloud & DevOps',
      icon: Cloud,
      color: '#00d4ff',
      items: [
        { name: 'AWS', icon: Cloud },
        { name: 'Azure', icon: Cloud },
        { name: 'GCP', icon: Cloud },
        { name: 'Docker', icon: Package },
        { name: 'Kubernetes', icon: Boxes },
        { name: 'Jenkins', icon: Settings }
      ]
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      color: '#0066ff',
      items: [
        { name: 'React Native', icon: Smartphone },
        { name: 'Flutter', icon: Smartphone },
        { name: 'Android Studio', icon: Smartphone },
        { name: 'Expo', icon: Rocket }
      ]
    },
    {
      category: 'Industrial Protocols',
      icon: Radio,
      color: '#00d4ff',
      items: [
        { name: 'Modbus TCP/RTU', icon: Cable },
        { name: 'OPC UA', icon: Network },
        { name: 'Profibus', icon: CircuitBoard },
        { name: 'EtherCAT', icon: Network },
        { name: 'CANopen', icon: Cable }
      ]
    },
    {
      category: 'IoT Connectivity',
      icon: Wifi,
      color: '#0066ff',
      items: [
        { name: 'MQTT', icon: Wifi },
        { name: 'CoAP', icon: Network },
        { name: 'LoRaWAN', icon: Waves },
        { name: 'Sigfox', icon: Radio },
        { name: 'BLE', icon: Wifi },
        { name: 'Zigbee', icon: Network }
      ]
    },
    {
      category: 'AI & ML Tools',
      icon: Brain,
      color: '#00d4ff',
      items: [
        { name: 'TensorFlow', icon: Brain },
        { name: 'PyTorch', icon: Zap },
        { name: 'OpenCV', icon: Eye },
        { name: 'Scikit-learn', icon: Microscope },
        { name: 'Keras', icon: Activity }
      ]
    },
    {
      category: 'Embedded Systems',
      icon: Cpu,
      color: '#0066ff',
      items: [
        { name: 'NVIDIA Jetson', icon: Cpu },
        { name: 'Raspberry Pi', icon: CircuitBoard },
        { name: 'Intel NUC', icon: Cpu },
        { name: 'Siemens PLCs', icon: Cog }
      ]
    },
    {
      category: 'Robotics',
      icon: Cog,
      color: '#00d4ff',
      items: [
        { name: 'ROS', icon: Cog },
        { name: 'Computer Vision', icon: Eye },
        { name: 'Collaborative Robots', icon: Activity },
        { name: 'Autonomous Drones', icon: Rocket }
      ]
    },
    {
      category: 'Design & Simulation',
      icon: Layers,
      color: '#0066ff',
      items: [
        { name: 'Fusion 360', icon: Hammer },
        { name: 'SolidWorks', icon: Ruler },
        { name: 'Altium Designer', icon: CircuitBoard },
        { name: 'KiCad', icon: Cable },
        { name: 'Figma', icon: Palette }
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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
    <section ref={sectionRef} id="about" style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, rgba(10, 14, 39, 0.5) 0%, rgba(26, 31, 58, 0.8) 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-5%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(0, 102, 255, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite'
      }}></div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '5rem',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 1s ease'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '800',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            About Us
          </h2>
          <div style={{
            width: '100px',
            height: '4px',
            background: 'linear-gradient(90deg, #00d4ff, #0066ff)',
            margin: '0 auto 2rem',
            borderRadius: '2px'
          }}></div>
          <p style={{
            fontSize: '1.3rem',
            color: 'rgba(255, 255, 255, 0.8)',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.8'
          }}>
            Comprehensive expertise across the entire industrial automation spectrum, from field-level devices to enterprise management systems.
          </p>
        </div>

        {/* Two Column Layout: Team Strengths + Automation Pyramid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '3rem',
          marginBottom: '5rem',
          alignItems: 'start'
        }}>
          {/* Left: Our Team's Strengths */}
          <div>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '2rem',
              background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Our Team's Strengths
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {expertiseAreas.map((area, idx) => (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1.5rem',
                  alignItems: 'start',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
                  transition: `all 0.8s ease ${idx * 0.15}s`,
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(10px)';
                  e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.5)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 102, 255, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  <div style={{
                    color: area.color,
                    flexShrink: 0
                  }}>
                    {area.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '1.2rem',
                      color: 'rgba(255, 255, 255, 0.95)',
                      fontWeight: '700',
                      lineHeight: '1.4',
                      marginBottom: '0.8rem'
                    }}>
                      {area.title}
                    </div>
                    <div style={{
                      fontSize: '0.95rem',
                      color: 'rgba(255, 255, 255, 0.6)',
                      lineHeight: '1.6'
                    }}>
                      {area.skills.map((skill, i) => (
                        <div key={i} style={{ marginBottom: '0.3rem' }}>• {skill}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Automation Pyramid */}
          <div style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 1s ease 0.4s'
          }}>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '2rem',
              background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Expertise Across All Automation Levels
            </h3>
            <div style={{
              background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '15px',
              padding: '2rem',
              backdropFilter: 'blur(10px)',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                minHeight: '400px',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <img 
                  src={content2Image}
                  alt="Industrial Automation Pyramid - From Field Level to Management Level"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block'
                  }}
                  onError={(e) => {
                    console.error('Image failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <p style={{
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.7)',
                marginTop: '1.5rem',
                lineHeight: '1.6',
                textAlign: 'center'
              }}>
                From field devices to enterprise management systems, we cover all levels of industrial automation
              </p>
            </div>
          </div>
        </div>

        {/* Technical Stack Section */}
        <div style={{
          marginBottom: '5rem'
        }}>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '3rem',
            background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Complete Technical Stack
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {technicalStack.map((stack, idx) => (
              <div key={idx} style={{
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.03) 0%, rgba(0, 102, 255, 0.03) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '15px',
                padding: '2rem',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s ease ${0.6 + idx * 0.1}s`,
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, rgba(0, 102, 255, 0.08) 100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 212, 255, 0.03) 0%, rgba(0, 102, 255, 0.03) 100%)';
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1.2rem'
                }}>
                  <div style={{
                    color: stack.color,
                    marginRight: '1rem'
                  }}>
                    {React.createElement(stack.icon, { size: 24 })}
                  </div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    color: 'rgba(255, 255, 255, 0.95)',
                    margin: 0
                  }}>
                    {stack.category}
                  </h4>
                </div>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  {stack.items.map((item, i) => {
                    const ItemIcon = item.icon;
                    return (
                      <span key={i} style={{
                        fontSize: '0.85rem',
                        padding: '0.5rem 0.9rem',
                        background: 'rgba(0, 212, 255, 0.1)',
                        border: '1px solid rgba(0, 212, 255, 0.2)',
                        borderRadius: '8px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        whiteSpace: 'nowrap',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 212, 255, 0.2)';
                        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}>
                        <ItemIcon size={16} style={{ color: stack.color }} />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '3rem'
        }}>
          <div style={{
            padding: '3rem',
            background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, rgba(0, 102, 255, 0.08) 100%)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 1s ease 1.2s'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <Settings size={32} style={{ color: '#00d4ff', marginRight: '1rem' }} />
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#00d4ff',
                margin: 0
              }}>
                Technical Excellence
              </h3>
            </div>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.8',
              color: 'rgba(255, 255, 255, 0.8)'
            }}>
              Deep expertise in industrial protocols (Modbus, Profibus, OPC UA), IIoT connectivity (MQTT, LoRaWAN, Sigfox), and advanced computing platforms including NVIDIA Jetson, Raspberry Pi, and industrial PLCs from Siemens and National Instruments.
            </p>
          </div>

          <div style={{
            padding: '3rem',
            background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.08) 0%, rgba(0, 212, 255, 0.08) 100%)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 1s ease 1.4s'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <Zap size={32} style={{ color: '#0066ff', marginRight: '1rem' }} />
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#0066ff',
                margin: 0
              }}>
                Full-Stack Capabilities
              </h3>
            </div>
            <p style={{
              fontSize: '1.1rem',
              lineHeight: '1.8',
              color: 'rgba(255, 255, 255, 0.8)'
            }}>
              Comprehensive development stack from frontend (React, Vue, Angular) to backend (FastAPI, Node.js, Django), cloud platforms (AWS, Azure, GCP), and AI/ML technologies (TensorFlow, PyTorch, OpenCV) for intelligent automation solutions.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </section>
  );
};

export default About;