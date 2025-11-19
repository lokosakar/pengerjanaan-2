'use client';
import React, { useLayoutEffect, useRef } from 'react';
import { Row, Col, Card, Divider } from 'antd';
import { 
  SketchOutlined, 
  GlobalOutlined, 
  SafetyCertificateOutlined, 
  HeartOutlined,
  ExperimentOutlined
} from '@ant-design/icons';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DATA CONSTANTS (Agar Code Lebih Bersih)
// ==========================================

const CORE_VALUES = [
  { title: 'Integrity', desc: 'Kejujuran & transparansi dalam setiap jahitan.', icon: <SafetyCertificateOutlined /> },
  { title: 'Inclusivity', desc: 'Fashion elegan untuk semua karakter.', icon: <GlobalOutlined /> },
  { title: 'Innovation', desc: 'Selalu bergerak maju dengan desain visioner.', icon: <ExperimentOutlined /> },
  { title: 'Passion', desc: 'Dibuat dengan hati dan dedikasi penuh.', icon: <HeartOutlined /> },
];

const CRAFTSMANSHIP = [
  { title: '01. Sketching', desc: 'Ide visioner dituangkan dalam sketsa detail.' },
  { title: '02. Material', desc: 'Kurasi kain premium dari sumber terbaik.' },
  { title: '03. Creation', desc: 'Pola dipotong dan dijahit oleh tangan ahli.' },
  { title: '04. Quality', desc: 'Inspeksi ketat demi kesempurnaan.' },
];

const TIMELINE = [
  { year: '2025', title: 'The Beginning', desc: 'Lahirnya visi SORA & CO. untuk mendefinisikan ulang elegansi.' },
  { year: '2026', title: 'Expansion', desc: 'Membuka gerai fisik pertama di Jakarta Selatan.' },
  { year: '2027', title: 'Global Stage', desc: 'Debut koleksi di panggung fashion internasional.' },
  { year: '2028', title: 'Legacy', desc: 'Menjadi ikon lifestyle mewah yang berkelanjutan.' },
];

export default function AboutPage() {
  const containerRef = useRef(null);
  
  // Refs untuk section animasi
  const heroRef = useRef(null);
  const valuesRef = useRef(null);
  const processRef = useRef(null);
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Hero Animation
      const tlHero = gsap.timeline();
      tlHero.fromTo('.hero-text', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power4.out' }
      )
      .fromTo('.hero-image',
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
        "-=1"
      );

      // 2. Values Cards Stagger
      gsap.fromTo('.value-card', 
        { y: 50, opacity: 0 },
        {
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
          }
        }
      );

      // 3. Process Steps
      gsap.fromTo('.process-step',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processRef.current,
            start: 'top 75%',
          }
        }
      );

      // 4. Timeline Items
      gsap.fromTo('.timeline-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.3,
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ backgroundColor: '#0f0f0f', color: '#fff', overflowX: 'hidden' }}>
      
      {/* Global Styles untuk Custom UI Elements */}
      <style jsx global>{`
        .luxury-card {
          background: #141414 !important;
          border: 1px solid #333 !important;
          transition: all 0.4s ease !important;
        }
        .luxury-card:hover {
          border-color: #d4af37 !important;
          transform: translateY(-10px);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.15);
        }
        .timeline-container::before {
          content: '';
          position: absolute;
          left: 20px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, #d4af37, transparent);
          z-index: 0;
        }
        @media (max-width: 768px) {
           .timeline-container::before { left: 15px; }
        }
      `}</style>

      {/* ================= HERO SECTION ================= */}
      <div ref={heroRef} style={{ padding: '120px 20px 80px', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <Row gutter={[48, 48]} align="middle" justify="center">
          <Col xs={24} md={12}>
            <h1 className="hero-text" style={{ 
              fontSize: 'clamp(2.5rem, 4vw, 4rem)', 
              fontFamily: "'Cinzel', serif", 
              color: '#d4af37', 
              lineHeight: '1.1',
              marginBottom: '20px' 
            }}>
              Crafting Legacy <br /> Through Style
            </h1>
            <p className="hero-text" style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: '1.8', fontFamily: 'Poppins, sans-serif' }}>
              SORA & CO. bukan sekadar label fashion. Kami adalah manifestasi dari 
              seni, detail, dan ekspresi diri. Setiap karya adalah dialog antara 
              tradisi klasik dan visi masa depan.
            </p>
            <div className="hero-text" style={{ width: '80px', height: '2px', background: '#d4af37', marginTop: '30px' }} />
          </Col>
          
          <Col xs={24} md={10}>
            <div className="hero-image" style={{ 
              position: 'relative', 
              borderRadius: '20px', 
              overflow: 'hidden', 
              border: '1px solid rgba(212,175,55,0.3)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
              <img 
                src="/Soraandco.png" // Pastikan path gambar benar
                alt="About Sora & Co"
                style={{ width: '100%', height: 'auto', display: 'block', filter: 'brightness(0.9)' }}
              />
              <div style={{ 
                position: 'absolute', inset: 0, 
                background: 'linear-gradient(to top, #0f0f0f 0%, transparent 40%)' 
              }} />
            </div>
          </Col>
        </Row>
      </div>

      {/* ================= VALUES SECTION ================= */}
      <div ref={valuesRef} style={{ padding: '100px 20px', background: '#141414' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', color: '#fff' }}>
            Our Core <span style={{ color: '#d4af37' }}>Values</span>
          </h2>
          <p style={{ opacity: 0.6 }}>Prinsip yang menjadi jiwa di setiap karya kami.</p>
        </div>

        <Row gutter={[24, 24]} justify="center" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {CORE_VALUES.map((val, i) => (
            <Col xs={24} sm={12} md={6} key={i}>
              <Card className="luxury-card value-card" bordered={false} bodyStyle={{ padding: '30px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: '#d4af37', marginBottom: '15px' }}>
                  {val.icon}
                </div>
                <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '10px', fontFamily: "'Cinzel', serif" }}>
                  {val.title}
                </h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem', margin: 0 }}>{val.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* ================= PROCESS SECTION ================= */}
      <div ref={processRef} style={{ padding: '100px 20px', backgroundColor: '#0f0f0f' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <SketchOutlined style={{ fontSize: '30px', color: '#d4af37', marginBottom: '10px' }} />
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', color: '#fff' }}>
            The Art of Crafting
          </h2>
        </div>

        <Row gutter={[32, 32]} justify="center" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {CRAFTSMANSHIP.map((step, i) => (
            <Col xs={24} sm={12} key={i} className="process-step">
              <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                padding: '20px', 
                borderBottom: '1px solid #333' 
              }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#d4af37', fontSize: '1.4rem', fontFamily: "'Cinzel', serif", marginBottom: '8px' }}>
                    {step.title}
                  </h3>
                  <p style={{ color: '#ccc', margin: 0, lineHeight: '1.6' }}>{step.desc}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* ================= TIMELINE SECTION ================= */}
      <div ref={timelineRef} style={{ padding: '100px 20px 150px', background: '#141414' }}>
        <h2 style={{ textAlign: 'center', fontFamily: "'Cinzel', serif", fontSize: '2.5rem', color: '#fff', marginBottom: '60px' }}>
          Our Journey
        </h2>

        <div className="timeline-container" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', paddingLeft: '40px' }}>
          {TIMELINE.map((item, i) => (
            <div key={i} className="timeline-item" style={{ marginBottom: '40px', position: 'relative' }}>
              {/* Dot Indicator */}
              <div style={{ 
                position: 'absolute', 
                left: '-26px', 
                top: '5px', 
                width: '14px', 
                height: '14px', 
                background: '#0f0f0f', 
                border: '2px solid #d4af37', 
                borderRadius: '50%',
                zIndex: 1
              }} />
              
              <span style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '1.1rem' }}>{item.year}</span>
              <h3 style={{ color: '#fff', fontSize: '1.5rem', fontFamily: "'Cinzel', serif", margin: '5px 0' }}>
                {item.title}
              </h3>
              <p style={{ color: '#999', fontSize: '1rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      

    </div>
  );
}