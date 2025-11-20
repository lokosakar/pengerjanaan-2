'use client';
import React, { useState } from 'react';
import { Card, Avatar, Button, Divider, Form, Input, message, Row, Col } from 'antd';
import { UserOutlined, LogoutOutlined, SaveOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // Proteksi: Kalau gak login, tendang ke login page
  if (!user) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }
  
  // LOGIKA BARU: Update Profile (Simulasi)
  const handleUpdateProfile = (values) => {
    setLoading(true);
    // TODO: Di real app, update profile di AuthContext atau backend
    console.log('Update Profile Attempt:', values);

    setTimeout(() => {
      setLoading(false);
      message.success({
        content: 'Profile berhasil diperbarui!',
        style: { marginTop: '10vh' },
        duration: 2
      });
      // Di real app, user state di AuthContext akan diupdate di sini.
    }, 1500);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0f0f0f', 
      padding: '100px 20px', 
      backgroundImage: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)',
      fontFamily: "'Poppins', sans-serif"
    }}>
      {/* CSS untuk Input di Dark Mode (Re-check) */}
      <style jsx global>{`
        .ant-input, .ant-input-password, .ant-input-affix-wrapper {
          background-color: #0a0a0a !important;
          border: 1px solid #333 !important;
          color: #fff !important;
          height: 45px !important;
          border-radius: 8px !important;
        }
        .ant-input-affix-wrapper:hover, .ant-input-affix-wrapper:focus-within {
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.1) !important;
        }
        .ant-form-item-label > label {
            color: #d4af37 !important;
            font-weight: 600;
        }
      `}</style>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#d4af37', fontFamily: "'Cinzel', serif", textAlign: 'center', marginBottom: '40px', fontSize: '2.5rem' }}>
          Account Settings
        </h1>

        <Row gutter={[30, 30]} justify="center">
          
          {/* KOLOM KIRI: INFO CARD */}
          <Col xs={24} md={10}>
            <Card
              variant="borderless" // ✅ FIX DEPRECATED
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '16px',
                boxShadow: '0 0 40px rgba(0,0,0,0.5)',
                padding: '10px 0',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
              }}
            >
              {/* Avatar yang Lebih Besar dan Berkilau */}
              <Avatar 
                size={120} 
                src={user.avatar} 
                icon={<UserOutlined />} 
                style={{ 
                  backgroundColor: '#d4af37', 
                  marginBottom: '20px',
                  border: '4px solid #fff',
                  boxShadow: '0 0 15px rgba(212, 175, 55, 0.5)'
                }} 
              />
              <h2 style={{ color: '#fff', margin: 0, fontFamily: "'Cinzel', serif", fontSize: '1.8rem' }}>{user.name}</h2>
              <p style={{ color: '#888', margin: '5px 0 15px 0' }}>{user.email}</p>
              
              {/* Badge Keanggotaan */}
              <span style={{ 
                display: 'inline-block', 
                padding: '6px 15px', 
                backgroundColor: '#d4af37', 
                color: '#000', 
                borderRadius: '30px',
                fontSize: '13px',
                fontWeight: 'bold',
                letterSpacing: '0.5px'
              }}>
                PREMIUM MEMBER
              </span>
              
              <Divider style={{ borderColor: '#333', margin: '30px 0' }} />
              
              {/* Button Logout terpisah di Card Info */}
              <Button 
                danger 
                block 
                icon={<LogoutOutlined />} 
                onClick={logout}
                style={{ 
                  height: '45px', 
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  backgroundColor: '#333',
                  borderColor: '#ff4d4f',
                  color: '#ff4d4f',
                  maxWidth: '200px'
                }}
              >
                Log Out
              </Button>
            </Card>
          </Col>

          {/* KOLOM KANAN: FORM SETTINGS */}
          <Col xs={24} md={14}>
            <Card 
              variant="borderless"
              title={<span style={{ color: '#d4af37', fontFamily: "'Cinzel', serif", fontSize: '1.2rem' }}>Personal Information</span>}
              style={{ 
                backgroundColor: '#141414', 
                border: '1px solid #d4af37',
                borderRadius: '16px',
                boxShadow: '0 0 40px rgba(212, 175, 55, 0.1)',
              }}
              headStyle={{ borderBottom: '1px solid #333' }}
            >
              <Form 
                form={form}
                layout="vertical" 
                initialValues={{ name: user.name, email: user.email }}
                onFinish={handleUpdateProfile}
              >
                
                {/* Full Name */}
                <Form.Item label="Full Name" name="name" rules={[{ required: true, message: 'Please input your name!' }]}>
                  <Input 
                     prefix={<UserOutlined style={{ color: '#d4af37' }} />}
                  />
                </Form.Item>
                
                {/* Email Address (Disabled) */}
                <Form.Item label="Email Address" name="email">
                  <Input 
                     prefix={<MailOutlined style={{ color: '#666' }} />}
                     disabled 
                     placeholder="Email cannot be changed" 
                     style={{ cursor: 'not-allowed', color: '#666' }} 
                  />
                </Form.Item>
                
                {/* New Password */}
                <Divider orientation="left" style={{ borderColor: '#333' }}>
                    <span style={{ color: '#aaa' }}>Security</span>
                </Divider>

                <Form.Item 
                    label="New Password (Optional)" 
                    name="newPassword"
                    rules={[{ min: 6, message: 'Password must be at least 6 characters' }]}
                >
                    <Input.Password 
                       prefix={<LockOutlined style={{ color: '#d4af37' }} />}
                       placeholder="Enter new password to change"
                    />
                </Form.Item>
                
                {/* BUTTON SAVE */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '30px' }}>
                   <Button 
                     htmlType="submit"
                     icon={<SaveOutlined />} 
                     type="primary" 
                     loading={loading}
                     style={{ 
                       backgroundColor: '#d4af37', 
                       color: '#000',
                       fontWeight: 'bold',
                       height: '45px',
                       borderRadius: '8px'
                     }}
                   >
                     {loading ? 'Saving...' : 'Save Changes'}
                   </Button>
                </div>
              </Form>
            </Card>
          </Col>
          
        </Row>
      </div>
    </div>
  );
}