'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Button, Card, InputNumber, Modal, Radio, message, Spin } from 'antd';
import { useCart } from '../context/CartContext'; 
import { gsap } from 'gsap';
import { LoadingOutlined, DeleteOutlined } from '@ant-design/icons';

export default function CartPage() {
  const { items, addToCart, removeFromCart, clearCart, totalPrice } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [payment, setPayment] = useState('Bank Transfer');
  const [loading, setLoading] = useState(false);
  const cartRef = useRef(null);
  const totalRef = useRef(null);

  // Animasi Masuk (GSAP)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (cartRef.current && cartRef.current.children.length > 0) {
        gsap.fromTo(
          cartRef.current.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );
      }

      if (totalRef.current) {
        gsap.fromTo(
          totalRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item);
  };

  const handleRemove = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromCart(id);
  };

  const handleCheckout = () => {
    setLoading(true);
    const shimmer = gsap.timeline();
    shimmer.to('.payment-overlay', {
      backgroundPosition: '200% center',
      duration: 2,
      ease: 'linear',
      repeat: -1,
    });

    setTimeout(() => {
      setLoading(false);
      shimmer.kill();
      message.success({
        content: `Pembayaran via ${payment} berhasil! ✨`,
        style: {
          backgroundColor: '#d4af37',
          color: '#000',
          borderRadius: '12px',
          border: 'none',
          fontWeight: 600,
        },
        duration: 2.5,
      });
      clearCart();
      setIsModalOpen(false);
    }, 2000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
        color: '#d4af37',
        padding: '100px 20px',
        fontFamily: 'Cinzel, serif',
        backgroundImage: 'url("/your-mahakarya-bg.jpg")', // Pastikan background ada atau hapus baris ini
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor:  '#0A0A0A',
      }}
    >
      {/* --- CSS KHUSUS UNTUK EFEK GAMBAR MEWAH --- */}
      <style jsx global>{`
        .luxury-img-container {
          position: relative;
          width: 120px;
          height: 120px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.2);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
          cursor: pointer;
        }
        
        /* Efek Hover Container: Glow Emas & Naik Dikit */
        .luxury-img-container:hover {
          border-color: #d4af37;
          box-shadow: 0 0 25px rgba(212, 175, 55, 0.3); 
          transform: translateY(-3px);
        }

        /* Gambar di dalamnya */
        .luxury-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        /* Zoom gambar saat hover */
        .luxury-img-container:hover .luxury-img {
          transform: scale(1.15);
        }

        /* Card Item Style */
        .card-item {
            transition: all 0.3s ease;
            background-color: #141414 !important;
            border: 1px solid #333 !important;
        }
        .card-item:hover {
            border-color: #d4af37 !important;
            box-shadow: 0 10px 40px rgba(212, 175, 55, 0.1) !important;
        }
      `}</style>

      <h1
        style={{
          textAlign: 'center',
          color: '#d4af37',
          fontSize: '2.8rem',
          fontWeight: '700',
          letterSpacing: '3px',
          marginBottom: '60px',
          textShadow: '0 0 10px rgba(212,175,55,0.4)',
        }}
      >
        Karya Keranjangmu
      </h1>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
           <h3 style={{ opacity: 0.8, fontFamily: 'Poppins, sans-serif', color: '#d4af37', fontSize: '1.5rem' }}>
             Keranjangmu masih kosong.
           </h3>
           <p style={{ color: '#666', marginTop: '10px' }}>Mari temukan mahakarya untukmu.</p>
        </div>
      ) : (
        <div
          ref={cartRef}
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {items.map((item) => (
            <Card
              key={item.id}
              bordered={false}
              className="card-item"
              style={{
                borderRadius: '16px',
                color: '#d4af37',
                overflow: 'hidden'
              }}
              bodyStyle={{ padding: '25px' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {/* === GAMBAR MEWAH === */}
                <div className="luxury-img-container">
                  <img
                    src={item.image || item.img || 'https://via.placeholder.com/120'}
                    alt={item.name}
                    className="luxury-img"
                  />
                </div>

                {/* Detail Produk */}
                <div style={{ flex: 1, marginLeft: '30px' }}>
                  <h3 style={{ 
                      marginBottom: '8px', 
                      color: '#fff', 
                      fontSize: '1.4rem', 
                      fontFamily: "'Cinzel', serif",
                      letterSpacing: '1px' 
                  }}>
                    {item.name}
                  </h3>
                  <p style={{ 
                      color: '#d4af37', 
                      marginBottom: '5px', 
                      margin: 0, 
                      fontSize: '1.1rem', 
                      fontWeight: 'bold' 
                  }}>
                    Rp {item.price?.toLocaleString() || 0}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                    Quantity: {item.qty}
                  </p>
                </div>

                {/* Kontrol Quantity Modern */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#0a0a0a',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    border: '1px solid #333'
                  }}
                >
                  <Button
                    htmlType="button"
                    onClick={(e) => handleRemove(e, item.id)}
                    size="small"
                    type="text"
                    icon={item.qty === 1 ? <DeleteOutlined /> : null}
                    style={{
                      color: item.qty === 1 ? '#ff4d4f' : '#d4af37',
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}
                  >
                    {item.qty > 1 && "−"}
                  </Button>
                  
                  <span style={{ 
                      color: '#fff', 
                      minWidth: '24px', 
                      textAlign: 'center', 
                      fontWeight: '600',
                      fontSize: '1.1rem'
                  }}>
                    {item.qty}
                  </span>
                  
                  <Button
                    htmlType="button"
                    onClick={(e) => handleAdd(e, item)}
                    size="small"
                    type="text"
                    style={{
                      color: '#d4af37',
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}
                  >
                    +
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {/* Summary & Checkout */}
          <div
            ref={totalRef}
            style={{
              textAlign: 'right',
              marginTop: '40px',
              paddingTop: '30px',
              borderTop: '1px solid rgba(212, 175, 55, 0.3)',
            }}
          >
            <h3 style={{ color: '#fff', fontSize: '1.5rem', fontFamily: "'Cinzel', serif" }}>
              Total Mahakarya: <span style={{ color: '#d4af37' }}>Rp {totalPrice?.toLocaleString() || 0}</span>
            </h3>
            <div style={{ marginTop: '30px', display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
              <Button
                htmlType="button"
                onClick={clearCart}
                danger
                size="large"
                style={{
                  borderRadius: '12px',
                  background: 'transparent',
                  border: '1px solid #ff4d4f',
                  color: '#ff4d4f'
                }}
              >
                Kosongkan
              </Button>
              <Button
                htmlType="button"
                type="primary"
                size="large"
                onClick={() => setIsModalOpen(true)}
                style={{
                  backgroundColor: '#d4af37',
                  color: '#000',
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  padding: '0 40px',
                  border: 'none',
                  fontSize: '16px'
                }}
              >
                Checkout Securely
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Pembayaran */}
      <Modal
        title={<span style={{ color: '#d4af37', fontWeight: 700, fontSize: '1.2rem' }}>Secure Checkout</span>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        centered
        footer={[
          <Button
            key="cancel"
            onClick={() => setIsModalOpen(false)}
            style={{
              borderColor: '#333',
              color: '#888',
              background: 'transparent',
            }}
          >
            Batal
          </Button>,
          <Button
            key="pay"
            type="primary"
            onClick={handleCheckout}
            style={{
              backgroundColor: '#d4af37',
              color: '#000',
              fontWeight: 'bold',
              border: 'none'
            }}
          >
            Konfirmasi Pembayaran
          </Button>,
        ]}
        styles={{
          content: { backgroundColor: '#141414', border: '1px solid #333', borderRadius: '16px', padding: '20px' },
          header: { backgroundColor: '#141414', borderBottom: '1px solid #333', paddingBottom: '15px' },
          body: { paddingTop: '20px' },
          footer: { borderTop: 'none', paddingTop: '20px' }
        }}
      >
        {loading ? (
          <div
            className="payment-overlay"
            style={{
              textAlign: 'center',
              color: '#d4af37',
              fontWeight: '600',
              padding: '40px 0',
              background: 'linear-gradient(120deg, #1a1a1a 30%, #2a2a2a 50%, #1a1a1a 70%)',
              backgroundSize: '200% auto',
              borderRadius: '10px',
            }}
          >
            <Spin
              indicator={<LoadingOutlined style={{ fontSize: 40, color: '#d4af37', marginBottom: '15px' }} spin />}
            />
            <p style={{ fontSize: '1.1rem', color: '#fff' }}>
              Memproses pesanan Anda...
            </p>
          </div>
        ) : (
          <Radio.Group
            onChange={(e) => setPayment(e.target.value)}
            value={payment}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
              color: '#d4af37',
            }}
          >
            {['Bank Transfer', 'Credit Card', 'E-Wallet'].map(method => (
               <Radio 
                 key={method} 
                 value={method} 
                 style={{ 
                   color: '#fff', 
                   padding: '15px', 
                   border: '1px solid #333', 
                   borderRadius: '8px',
                   transition: 'all 0.3s'
                 }}
               >
                 <span style={{ fontSize: '1rem' }}>{method}</span>
               </Radio>
            ))}
          </Radio.Group>
        )}
      </Modal>
    </div>
  );
}