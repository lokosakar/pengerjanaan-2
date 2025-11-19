'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Form, Input, Button, Row, Col, message, Card, Divider } from 'antd';
import { 
  SendOutlined, 
  EnvironmentOutlined, 
  PhoneOutlined, 
  MailOutlined,
  InstagramOutlined,
  TwitterOutlined,
  LinkedinFilled
} from '@ant-design/icons';
import { gsap } from 'gsap';

export default function ContactPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  // ============================
  // ANIMATION
  // ============================
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger animation untuk semua elemen dengan class .anim-item
      gsap.fromTo(
        '.anim-item',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // ============================
  // HANDLER
  // ============================
  const onFinish = (values) => {
    setLoading(true);
    
    // Simulasi API call
    setTimeout(() => {
      console.log('Success:', values);
      setLoading(false);
      message.success({
        content: 'Pesan berhasil dikirim! Tim kami akan menghubungi Anda segera.',
        style: { marginTop: '10vh' },
        duration: 3
      });
      form.resetFields();
    }, 1500);
  };

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: '#0f0f0f',
        color: '#fff',
        minHeight: '100vh',
        padding: '120px 20px 60px',
        overflowX: 'hidden'
      }}
    >
      {/* CSS Override untuk Ant Design di Dark Mode */}
      <style jsx global>{`
        .custom-input input, .custom-input textarea {
          background-color: #1a1a1a !important;
          border: 1px solid #333 !important;
          color: #fff !important;
          border-radius: 8px !important;
        }
        .custom-input input::placeholder, .custom-input textarea::placeholder {
          color: #555 !important;
        }
        .custom-input input:focus, .custom-input textarea:focus {
          border-color: #d4af37 !important;
          box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.1) !important;
        }
        .ant-form-item-label > label {
          color: #d4af37 !important;
          font-family: 'Cinzel', serif;
        }
        .contact-card {
            background: #141414;
            border: 1px solid #2a2a2a;
            border-radius: 16px;
        }
        .social-btn:hover {
            color: #d4af37 !important;
            border-color: #d4af37 !important;
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* HEADER */}
        <div className="anim-item" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3.5rem', color: '#d4af37', fontFamily: "'Cinzel', serif", marginBottom: '10px' }}>
            Get in Touch
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>
            Punya pertanyaan tentang koleksi kami atau ingin berkolaborasi? <br/>
            Kami siap mendengar dari Anda.
          </p>
        </div>

        <Row gutter={[48, 48]}>
          
          {/* LEFT COLUMN: INFO */}
          <Col xs={24} lg={10} className="anim-item">
            <div style={{ padding: '20px' }}>
              <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px', fontFamily: "'Cinzel', serif" }}>
                SORA & CO. HQ
              </h2>
              
              <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <EnvironmentOutlined style={{ fontSize: '24px', color: '#d4af37', marginTop: '5px' }} />
                <div>
                  <h4 style={{ color: '#d4af37', margin: 0, fontSize: '1.1rem' }}>Visit Us</h4>
                  <p style={{ color: '#aaa', lineHeight: '1.6', margin: 0 }}>
                    Jl. Senopati No. 88, Kebayoran Baru<br/>
                    Jakarta Selatan, 12190<br/>
                    Indonesia
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <MailOutlined style={{ fontSize: '24px', color: '#d4af37', marginTop: '5px' }} />
                <div>
                  <h4 style={{ color: '#d4af37', margin: 0, fontSize: '1.1rem' }}>Email Us</h4>
                  <p style={{ color: '#aaa', margin: 0 }}>hello@soraandco.id</p>
                  <p style={{ color: '#aaa', margin: 0 }}>support@soraandco.id</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <PhoneOutlined style={{ fontSize: '24px', color: '#d4af37', marginTop: '5px' }} />
                <div>
                  <h4 style={{ color: '#d4af37', margin: 0, fontSize: '1.1rem' }}>Call Us</h4>
                  <p style={{ color: '#aaa', margin: 0 }}>+62 21 555 0199</p>
                  <p style={{ color: '#aaa', margin: 0 }}>Mon - Fri, 09:00 - 18:00</p>
                </div>
              </div>

              <Divider style={{ borderColor: '#333' }} />
              
              <div style={{ display: 'flex', gap: '15px' }}>
                {[<InstagramOutlined />, <TwitterOutlined />, <LinkedinFilled />].map((icon, i) => (
                  <Button 
                    key={i} 
                    shape="circle" 
                    icon={icon} 
                    className="social-btn"
                    style={{ 
                        background: 'transparent', 
                        borderColor: '#555', 
                        color: '#aaa' 
                    }} 
                  />
                ))}
              </div>
            </div>
          </Col>

          {/* RIGHT COLUMN: FORM */}
          <Col xs={24} lg={14} className="anim-item">
            <Card className="contact-card" bordered={false} bodyStyle={{ padding: '40px' }}>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
              >
                <Row gutter={20}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Name"
                      name="name"
                      rules={[{ required: true, message: 'Please input your name!' }]}
                    >
                      <Input className="custom-input" placeholder="John Doe" size="large" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Email"
                      name="email"
                      rules={[
                        { required: true, message: 'Please input your email!' },
                        { type: 'email', message: 'Please enter a valid email!' }
                      ]}
                    >
                      <Input className="custom-input" placeholder="john@example.com" size="large" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label="Subject"
                  name="subject"
                  rules={[{ required: true, message: 'Please input a subject!' }]}
                >
                  <Input className="custom-input" placeholder="Collaboration / Order Inquiry" size="large" />
                </Form.Item>

                <Form.Item
                  label="Message"
                  name="message"
                  rules={[{ required: true, message: 'Please write your message!' }]}
                >
                  <Input.TextArea 
                    className="custom-input" 
                    rows={6} 
                    placeholder="Tell us more about your inquiry..." 
                  />
                </Form.Item>

                <Form.Item style={{ marginBottom: 0 }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={loading}
                    icon={<SendOutlined />}
                    block
                    style={{
                      backgroundColor: '#d4af37',
                      borderColor: '#d4af37',
                      color: '#000',
                      fontWeight: 'bold',
                      height: '50px',
                      borderRadius: '8px'
                    }}
                  >
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

        </Row>
      </div>
    </div>
  );
}