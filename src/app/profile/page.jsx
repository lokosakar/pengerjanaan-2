'use client';
import React, { useState } from 'react';
import { Card, Avatar, Button, Divider, Form, Input, message } from 'antd';
import { UserOutlined, LogoutOutlined, SaveOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm(); // Menggunakan Form instance

  // Proteksi: Kalau gak login, tendang ke login page
  if (!user) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }
  
  // LOGIKA BARU: Update Profile (Simulasi)
  const handleUpdateProfile = (values) => {
    setLoading(true);
    // TODO: Di masa depan, di sini ada logic untuk memanggil API backend
    console.log('Update Profile Attempt:', values);

    setTimeout(() => {
      setLoading(false);
      message.success({
        content: 'Profile berhasil diperbarui!',
        style: { marginTop: '10vh' },
        duration: 2
      });
      // Di real app, state user di AuthContext akan diupdate di sini.
    }, 1500);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0f0f0f', 
      padding: '100px 20px', 
      backgroundImage: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)',
    }}>
      {/* CSS untuk Input di Dark Mode */}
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
      
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ color: '#d4af37', fontFamily: "'Cinzel', serif", textAlign: 'center', marginBottom: '40px', fontSize: '2.5rem' }}>
          Account Settings
        </h1>

        <Card 
          variant="borderless"
          style={{ 
            backgroundColor: '#141414', 
            border: '1px solid #d4af37', // Border Emas
            borderRadius: '16px',
            boxShadow: '0 0 40px rgba(212, 175, 55, 0.1)' // Shadow Emas
          }}
        >
          {/* HEADER AVATAR & INFO */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', paddingBottom: '30px' }}>
            <Avatar size={80} src={user.avatar} icon={<UserOutlined />} style={{ backgroundColor: '#d4af37' }} />
            <div>
               <h2 style={{ color: '#fff', margin: 0, fontFamily: "'Cinzel', serif" }}>{user.name}</h2>
               <p style={{ color: '#888', margin: 0 }}>{user.email}</p>
               <span style={{ 
                 display: 'inline-block', 
                 marginTop: '5px', 
                 padding: '4px 12px', 
                 backgroundColor: '#d4af37', // Background Emas Penuh
                 color: '#000', // Teks Hitam
                 borderRadius: '5px',
                 fontSize: '12px',
                 fontWeight: 'bold'
               }}>
                 PREMIUM MEMBER
               </span>
            </div>
          </div>

          <Divider style={{ borderColor: '#333' }} />
          
          {/* FORM PENGATURAN */}
          <Form 
            form={form}
            layout="vertical" 
            initialValues={{ name: user.name, email: user.email }}
            onFinish={handleUpdateProfile} // ✅ LOGIKA BARU DI SINI
          >
            <Form.Item label="Full Name" name="name" rules={[{ required: true, message: 'Please input your name!' }]}>
              <Input 
                 prefix={<UserOutlined style={{ color: '#d4af37' }} />}
              />
            </Form.Item>
            
            <Form.Item label="Email Address" name="email">
              <Input 
                 prefix={<LockOutlined style={{ color: '#666' }} />}
                 disabled 
                 placeholder="Email cannot be changed" 
                 style={{ cursor: 'not-allowed', color: '#666' }} 
              />
            </Form.Item>
            
            <Form.Item label="New Password (Optional)" name="newPassword">
                <Input.Password 
                   prefix={<LockOutlined style={{ color: '#d4af37' }} />}
                   placeholder="Enter new password (optional)"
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
          
          <Divider style={{ borderColor: '#333', margin: '30px 0' }} />
          
          {/* BUTTON LOGOUT */}
          <Button 
            danger 
            block 
            icon={<LogoutOutlined />} 
            onClick={logout}
            style={{ 
              height: '45px', 
              fontWeight: 'bold',
              borderRadius: '8px',
              backgroundColor: '#333', // Warna abu gelap untuk kontras
              borderColor: '#ff4d4f',
              color: '#ff4d4f'
            }}
          >
            Log Out
          </Button>
        </Card>
      </div>
    </div>
  );
}