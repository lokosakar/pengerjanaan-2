'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Row, Col, Divider, Button } from 'antd'; // Import AntD components
import { gsap } from 'gsap';
import { Instagram, Facebook, Linkedin } from 'lucide-react'; 
import { ArrowRightOutlined } from '@ant-design/icons'; // Icon untuk link

const QUICK_LINKS = [
    { name: 'Our Story', href: '/about' },
    { name: 'Full Collection', href: '/products' },
    { name: 'Customer Support', href: '/contact' },
    { name: 'Privacy Policy', href: '#' },
];

const CORPORATE_LINKS = [
    { name: 'Careers', href: '#' },
    { name: 'Affiliate Program', href: '#' },
    { name: 'Security & Terms', href: '#' },
    { name: 'Press & Media', href: '#' },
];

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    // Animasi muncul dari bawah (untuk seluruh kolom)
    gsap.fromTo(
      '.footer-col',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  // Style helper untuk link navigasi
  const linkStyle = {
    color: '#b8b8b8',
    transition: 'color 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '10px',
    textDecoration: 'none',
    fontSize: '14px',
  };

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: '#0a0a0a',
        padding: '80px 5% 30px',
        borderTop: '1px solid rgba(212, 175, 55, 0.15)',
        color: '#b8b8b8',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Glow background subtle (Lebih besar, lebih halus) */}
      <div
        style={{
          position: 'absolute',
          top: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(212,175,55,0.15), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
        <Row gutter={[40, 40]}>
          
          {/* Column 1: Brand Info & Socials */}
          <Col xs={24} md={12} lg={8} className="footer-col">
            <h1 
              style={{ 
                color: '#d4af37', 
                fontFamily: "'Cinzel', serif", 
                fontSize: '30px', 
                fontWeight: '700',
                letterSpacing: '3px'
              }}
            >
              SORA & CO.
            </h1>
            <p style={{ fontSize: '15px', marginTop: '15px', marginBottom: '25px', lineHeight: '1.6', maxWidth: '350px' }}>
              We craft the finest apparel where modern vision meets timeless artistry. Elevate your expression.
            </p>
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
              {/* Social Icons with Hover Effect */}
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" style={{ color: '#d4af37', transition: 'transform 0.3s ease' }} title={Icon.name}>
                  <Icon size={24} 
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2) translateY(-2px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </Link>
              ))}
            </div>
          </Col>

          {/* Column 2: Quick Links */}
          <Col xs={12} md={6} lg={4} className="footer-col">
            <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '25px', fontWeight: '700', fontFamily: 'Cinzel, serif' }}>Quick Links</h3>
            {QUICK_LINKS.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                style={linkStyle} 
                onMouseEnter={(e) => e.currentTarget.style.color = '#d4af37'} 
                onMouseLeave={(e) => e.currentTarget.style.color = '#b8b8b8'}
              >
                <ArrowRightOutlined style={{ fontSize: '12px', opacity: 0.5 }} /> {link.name}
              </Link>
            ))}
          </Col>

          {/* Column 3: Corporate Info */}
          <Col xs={12} md={6} lg={4} className="footer-col">
            <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '25px', fontWeight: '700', fontFamily: 'Cinzel, serif' }}>Corporate</h3>
            {CORPORATE_LINKS.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                style={linkStyle} 
                onMouseEnter={(e) => e.currentTarget.style.color = '#d4af37'} 
                onMouseLeave={(e) => e.currentTarget.style.color = '#b8b8b8'}
              >
                 <ArrowRightOutlined style={{ fontSize: '12px', opacity: 0.5 }} /> {link.name}
              </Link>
            ))}
          </Col>
          
          {/* Column 4: Newsletter Subscription */}
          <Col xs={24} md={12} lg={8} className="footer-col">
            <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '20px', fontWeight: '700', fontFamily: 'Cinzel, serif' }}>Exclusive Access</h3>
            <p style={{ fontSize: '14px', color: '#b8b8b8', marginBottom: '15px' }}>
                Join our private list for the latest collection drops and VIP offers.
            </p>
            <div style={{ display: 'flex', gap: '0px' }}>
                {/* Input Field (Simulasi Ant Design Input) */}
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    style={{
                        padding: '10px 15px', 
                        flex: 1, 
                        borderRadius: '6px 0 0 6px', 
                        border: '1px solid #d4af37', 
                        backgroundColor: '#141414',
                        color: '#fff',
                        outline: 'none',
                    }} 
                />
                <Button 
                    type="primary" 
                    style={{ 
                        backgroundColor: '#d4af37', 
                        color: '#000', 
                        fontWeight: 'bold', 
                        borderRadius: '0 6px 6px 0',
                        height: '40px',
                        minWidth: '100px',
                        border: 'none',
                    }}
                >
                    Subscribe
                </Button>
            </div>
          </Col>
        </Row>

        <Divider style={{ borderColor: '#333', margin: '40px 0 20px 0' }} />

        {/* Bottom Copyright */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', fontSize: '13px', color: '#888' }}>
            <p style={{ margin: 0 }}>© 2025 PT. SORA & CO. All Rights Reserved. Crafted in Jakarta, Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}