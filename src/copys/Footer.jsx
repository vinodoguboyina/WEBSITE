import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (section) => {
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer id="contact" style={{
      background: 'linear-gradient(180deg, rgba(26, 31, 58, 0.8) 0%, rgba(10, 14, 39, 1) 100%)',
      padding: '5rem 2rem 2rem',
      position: 'relative',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          {/* Company Info */}
          <div>
            <h3 style={{
              fontSize: '2rem',
              fontWeight: '800',
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              LSTRGINOTECH
            </h3>
            <p style={{
              fontSize: '1rem',
              lineHeight: '1.8',
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '2rem'
            }}>
              Leading the digital transformation in manufacturing with innovative Industry 4.0 solutions that drive operational excellence and sustainable growth.
            </p>
            
            {/* Social Links */}
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              {[
                { icon: <Linkedin size={20} />, link: '#' },
                { icon: <Twitter size={20} />, link: '#' },
                { icon: <Facebook size={20} />, link: '#' }
              ].map((social, idx) => (
                <a key={idx} href={social.link} style={{
                  width: '45px',
                  height: '45px',
                  background: 'rgba(0, 212, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d4ff',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 102, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                  e.currentTarget.style.color = '#00d4ff';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1.3rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#fff'
            }}>
              Quick Links
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                { name: 'Home', id: 'home' },
                { name: 'Solutions', id: 'solutions' },
                { name: 'About', id: 'about' },
                { name: 'Contact', id: 'contact' }
              ].map((link, idx) => (
                <li key={idx} style={{ marginBottom: '1rem' }}>
                  <button 
                    onClick={() => handleNavClick(link.id)}
                    style={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.3s ease',
                      padding: 0
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#00d4ff';
                      e.currentTarget.style.paddingLeft = '10px';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}>
                    <span style={{
                      width: '6px',
                      height: '6px',
                      background: '#00d4ff',
                      borderRadius: '50%'
                    }}></span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 style={{
              fontSize: '1.3rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#fff'
            }}>
              Our Solutions
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                'IIoT Machine Maintenance',
                'Process Planning',
                'OEE Monitoring',
                'Energy Monitoring',
                'Welding Monitoring',
                'RFID Inventory'
              ].map((solution, idx) => (
                <li key={idx} style={{ marginBottom: '1rem' }}>
                  <button 
                    onClick={() => handleNavClick('solutions')}
                    style={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.3s ease',
                      padding: 0
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#00d4ff';
                      e.currentTarget.style.paddingLeft = '10px';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}>
                    <span style={{
                      width: '6px',
                      height: '6px',
                      background: '#0066ff',
                      borderRadius: '50%'
                    }}></span>
                    {solution}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Information - India & North America */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
          padding: '3rem',
          background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 102, 255, 0.05) 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          alignItems: 'stretch'
        }}>
          {/* India Contact */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }}>
            <h4 style={{
              fontSize: '1.3rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#00d4ff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <MapPin size={20} />
              India
            </h4>

            {/* Phone */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <Phone size={16} style={{ color: '#00d4ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Call Us</span>
              </div>
              <a href="tel:+916301889311" style={{
                display: 'block',
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                marginBottom: '0.4rem',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00d4ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                +91 6301889311
              </a>
              <a href="tel:+919901451935" style={{
                display: 'block',
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00d4ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                +91 99014 51935
              </a>
            </div>

            {/* Email */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <Mail size={16} style={{ color: '#00d4ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Email Us</span>
              </div>
              <a href="mailto:innotechrg2024@gmail.com" style={{
                display: 'block',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                marginBottom: '0.4rem',
                transition: 'color 0.3s ease',
                wordBreak: 'break-word'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00d4ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                innotechrg2024@gmail.com
              </a>
              <a href="mailto:technical@lstrginnotech.org" style={{
                display: 'block',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                wordBreak: 'break-word'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00d4ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                technical@lstrginnotech.org
              </a>
            </div>

            {/* Address */}
            <div style={{ marginTop: 'auto' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <MapPin size={16} style={{ color: '#00d4ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Visit Us</span>
              </div>
              <p style={{
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: '1.6',
                marginBottom: '1rem'
              }}>
                Embassy Signet,<br />
                Bengaluru, Karnataka 560103
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Embassy+Signet,+Bengaluru,+Karnataka+560103"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.6rem 1.5rem',
                  background: 'rgba(0, 212, 255, 0.1)',
                  border: '1px solid #00d4ff',
                  borderRadius: '25px',
                  color: '#00d4ff',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#00d4ff';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                  e.currentTarget.style.color = '#00d4ff';
                }}>
                View on Map
              </a>
            </div>
          </div>

          {/* North America Contact */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }}>
            <h4 style={{
              fontSize: '1.3rem',
              fontWeight: '700',
              marginBottom: '1.5rem',
              color: '#0066ff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <MapPin size={20} />
              North America
            </h4>

            {/* Phone */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <Phone size={16} style={{ color: '#0066ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Call Us</span>
              </div>
              <a href="tel:+15483337551" style={{
                display: 'block',
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                +1 5483337551
              </a>
            </div>

            {/* Email */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <Mail size={16} style={{ color: '#0066ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Email Us</span>
              </div>
              <a href="mailto:daniel.a@lstrginnotech.org" style={{
                display: 'block',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                marginBottom: '0.4rem',
                transition: 'color 0.3s ease',
                wordBreak: 'break-word'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                daniel.a@lstrginnotech.org
              </a>
              <a href="mailto:Anilkumar_Vadlamudi.lst@gmail.com" style={{
                display: 'block',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                wordBreak: 'break-word'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
                Anilkumar_Vadlamudi.lst@gmail.com
              </a>
            </div>

            {/* Address */}
            <div style={{ marginTop: 'auto' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '0.6rem'
              }}>
                <MapPin size={16} style={{ color: '#0066ff' }} />
                <span style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: '600'
                }}>Visit Us</span>
              </div>
              <p style={{
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: '1.6',
                marginBottom: '1rem'
              }}>
                218 Newman Dr, Cambridge,<br />
                ON - N1S 0E2, Canada
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=218+Newman+Dr,+Cambridge,+ON+N1S+0E2,+Canada"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.6rem 1.5rem',
                  background: 'rgba(0, 102, 255, 0.1)',
                  border: '1px solid #0066ff',
                  borderRadius: '25px',
                  color: '#0066ff',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#0066ff';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0, 102, 255, 0.1)';
                  e.currentTarget.style.color = '#0066ff';
                }}>
                View on Map
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{
            fontSize: '0.95rem',
            color: 'rgba(255, 255, 255, 0.6)'
          }}>
            © 2025 LSTRGINOTECH Pvt Ltd. All rights reserved.
          </div>
          
          <div style={{
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link, idx) => (
              <a key={idx} href="#" style={{
                fontSize: '0.95rem',
                color: 'rgba(255, 255, 255, 0.6)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#00d4ff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 100%)',
          border: 'none',
          borderRadius: '50%',
          color: '#fff',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 30px rgba(0, 102, 255, 0.4)',
          transition: 'all 0.3s ease',
          zIndex: 1000
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 102, 255, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 102, 255, 0.4)';
        }}>
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;