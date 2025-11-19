'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Button, Row, Col, Card, message, Modal, Badge, Tooltip } from 'antd';
import { ShoppingOutlined, ArrowRightOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from './context/CartContext';
import { useAuth } from './context/AuthContext'; // Import Auth
import { useRouter } from 'next/navigation'; // Import Router

gsap.registerPlugin(ScrollTrigger);

// Data dipindah keluar agar statis dan rapi
const FEATURED_PRODUCTS = [
  { id: 24, name: 'Jaket Kulit Premium', price: 1200000, img: '/products/jaket-kulit.jpg', tag: 'Luxury', stock: 5 },
  { id: 20, name: 'High Heels Elegance', price: 1300000, img: '/products/high-heels.jpg', tag: 'Limited', stock: 0 },
  { id: 31, name: 'Kaos Polo Classic', price: 500000, img: '/products/kaos-polo.jpg', tag: 'Best Seller', stock: 10 },
  { id: 55, name: 'Sneakers Canvas', price: 850000, img: '/products/sneakers-canvas.jpg', tag: 'New', stock: 8 },
];

export default function HomePage() {
  const { addToCart } = useCart();
  const { user } = useAuth(); // Ambil user
  const router = useRouter();
  
  const heroRef = useRef(null);
  const heroTextRef = useRef(null);
  const aboutRef = useRef(null);
  const featuredRef = useRef(null);

  // ✅ State Modal Login
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Animation (Load)
      const tl = gsap.timeline();
      tl.fromTo(
        '.hero-content',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power4.out' }
      );

      // 2. Hero Parallax Effect (Scroll)
      gsap.to(heroTextRef.current, {
        yPercent: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 3. About Section Reveal
      gsap.fromTo(
        aboutRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
          },
        }
      );

      // 4. Featured Cards Stagger
      gsap.fromTo(
        '.product-col',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 75%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // ✅ LOGIC SATPAM: Cek Auth dan Trigger Modal
  const handleCheckAuth = () => {
    if (!user) {
      setIsLoginModalOpen(true); // BUKA MODAL LOGIN
      return false;
    }
    return true;
  };

  // ✅ Fungsi handle add to cart dengan Satpam
  const handleAddToCart = (product) => {
    if (!handleCheckAuth()) {
      return; // STOP jika belum login
    }

    addToCart(product);
    message.success({
      content: `${product.name} berhasil ditambahkan!`,
      style: { marginTop: '10vh' },
      duration: 2,
    });
  };

  return (
    <div style={{ backgroundColor: '#0f0f0f', color: '#fff', overflowX: 'hidden' }}>
      {/* CSS Lokal untuk Hover Effect yang lebih smooth */}
      <style jsx global>{`
        .product-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
          border: 1px solid #2a2a2a !important;
          background-color: #1a1a1a !important;
          border-radius: 16px !important;
        }
        .product-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: #d4af37 !important;
          box-shadow: 0 15px 30px rgba(212, 175, 55, 0.25) !important; /* Lebih tegas */
        }
        .product-card .ant-card-cover img {
          transition: transform 0.5s ease;
        }
        .product-card:hover .ant-card-cover img {
          transform: scale(1.1);
        }
      `}</style>

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '90vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background Image dengan Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("/banner.jpg")', // Pastikan gambar ada di folder public
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
        >
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), #0f0f0f)' }} />
        </div>

        {/* Content */}
        <div ref={heroTextRef} style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 20px' }}>
          <h1
            className="hero-content"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', // Responsif font size
              fontWeight: '800',
              color: '#d4af37',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '20px',
              textShadow: '0 4px 20px rgba(0,0,0,0.5)',
              fontFamily: 'Cinzel, serif',
            }}
          >
            Fashion is Expression
          </h1>

          <p
            className="hero-content"
            style={{
              fontSize: '1.2rem',
              maxWidth: '600px',
              margin: '0 auto 40px',
              opacity: 0.9,
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            Discover timeless elegance and world-class craftsmanship tailored just for you.
          </p>

          <Button
            htmlType="button"
            className="hero-content"
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            style={{
              backgroundColor: '#d4af37',
              color: '#000',
              border: 'none',
              height: '50px',
              padding: '0 40px',
              fontSize: '16px',
              fontWeight: '700',
              borderRadius: '30px',
            }}
            onClick={() => {
              const element = document.getElementById('collection');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Collection
          </Button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        ref={aboutRef}
        style={{
          padding: '100px 20px',
          textAlign: 'center',
          backgroundColor: '#141414',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span style={{ color: '#d4af37', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}>
            The Story
          </span>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#fff',
              margin: '15px 0 30px',
              fontWeight: '700',
              fontFamily: 'Cinzel, serif',
            }}
          >
            Elevating The Soul
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.7, lineHeight: '1.8', fontFamily: 'Poppins, sans-serif' }}>
            PT. SORA & CO. is not just a fashion house; it implies a movement. 
            A luxury brand that blends modern vision with timeless artistry — 
            every detail crafted to elevate your confidence and style.
          </p>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section id="collection" style={{ padding: '100px 5%', backgroundColor: '#0f0f0f' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#d4af37',
              fontWeight: '700',
              fontFamily: 'Cinzel, serif',
              marginBottom: '10px'
            }}
          >
            Featured Collection
          </h2>
          <div style={{ width: '60px', height: '3px', background: '#d4af37', margin: '0 auto' }}></div>
        </div>

        <Row
          gutter={[32, 32]}
          justify="center"
          ref={featuredRef}
        >
          {FEATURED_PRODUCTS.map((p) => (
            <Col xs={24} sm={12} lg={6} key={p.id} className="product-col">
              <Badge.Ribbon 
                text={p.stock === 0 ? "Sold Out" : p.tag}
                color={p.stock === 0 ? "#ff4d4f" : "#d4af37"}
                style={{ display: p.tag || p.stock === 0 ? 'block' : 'none' }}
              >
                <Card
                  hoverable
                  className="product-card"
                  cover={
                    <div style={{ overflow: 'hidden', height: '350px' }}>
                      <img
                        src={p.img}
                        alt={p.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  }
                >
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '5px', fontFamily: 'Cinzel, serif' }}>
                      {p.name}
                    </h3>
                    <p style={{ color: '#d4af37', fontSize: '1rem', fontWeight: '600', marginBottom: '15px' }}>
                      Rp {p.price.toLocaleString()}
                    </p>

                    <Button
                      htmlType="button"
                      icon={<ShoppingOutlined />}
                      block
                      size="large"
                      disabled={p.stock === 0}
                      onClick={() => handleAddToCart(p)}
                      style={{
                        backgroundColor: p.stock === 0 ? '#333' : 'transparent',
                        borderColor: p.stock === 0 ? '#333' : '#d4af37',
                        color: p.stock === 0 ? '#666' : '#d4af37',
                        fontWeight: '600',
                        borderRadius: '8px',
                      }}
                      onMouseEnter={(e) => {
                        if (p.stock > 0) {
                          e.currentTarget.style.backgroundColor = '#d4af37';
                          e.currentTarget.style.color = '#000';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (p.stock > 0) {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#d4af37';
                        }
                      }}
                    >
                      {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </Button>
                  </div>
                </Card>
              </Badge.Ribbon>
            </Col>
          ))}
        </Row>
      </section>

      {/* === MODAL PERINGATAN LOGIN === */}
      <Modal
        title={<span style={{ color: '#d4af37', fontSize: '1.2rem' }}><LockOutlined /> Akses Terbatas</span>}
        open={isLoginModalOpen}
        onCancel={() => setIsLoginModalOpen(false)}
        footer={[
          <Button key="back" onClick={() => setIsLoginModalOpen(false)} style={{ color: '#aaa', borderColor: '#333', background: 'transparent' }}>
            Nanti Saja
          </Button>,
          <Button 
            key="login" 
            type="primary" 
            icon={<LoginOutlined />}
            onClick={() => router.push('/login')} // Redirect ke Login
            style={{ backgroundColor: '#d4af37', color: '#000', fontWeight: 'bold', border: 'none' }}
          >
            Login Sekarang
          </Button>
        ]}
        centered
        styles={{ 
            content: { backgroundColor: '#141414', border: '1px solid #d4af37' },
            header: { backgroundColor: 'transparent', borderBottom: '1px solid #333' }
        }}
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <p style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '10px' }}>
            Maaf, Anda harus login terlebih dahulu.
          </p>
          <p style={{ color: '#888' }}>
            Silakan masuk ke akun Anda untuk mulai berbelanja dan menyimpan item ke keranjang.
          </p>
        </div>
      </Modal>

    </div>
  );
}