'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { message } from 'antd';
import { LockOutlined, CheckCircleOutlined, UserOutlined } from '@ant-design/icons';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // ✅ 1. Memuat session saat aplikasi diinisialisasi (Hanya di Client Side)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedSession = localStorage.getItem('sora_current_session');
      if (storedSession) {
        try {
          setUser(JSON.parse(storedSession));
        } catch (e) {
          console.error("Gagal memparsing session user:", e);
          localStorage.removeItem('sora_current_session');
        }
      }
      setLoading(false);
    }
  }, []);

  // ==========================================
  // DATABASE HELPER (Simulasi LocalStorage)
  // Kunci penyimpanan: 'sora_users_db'
  // ==========================================
  const getUsersDB = () => {
    // Memastikan data yang diambil selalu Array dan aman dari error JSON
    try {
      const db = localStorage.getItem('sora_users_db');
      return db ? JSON.parse(db) : [];
    } catch (e) {
      console.error("Error retrieving user DB:", e);
      return [];
    }
  };

  const saveUserToDB = (userData) => {
    const db = getUsersDB();
    db.push(userData);
    // ✅ Menyimpan array user yang sudah diupdate
    localStorage.setItem('sora_users_db', JSON.stringify(db));
  };

  // ==========================================
  // AUTH ACTIONS
  // ==========================================
  
  // 2. Login Logic (Aman dengan pengecekan bertahap)
  const login = (email, password) => {
    const usersDB = getUsersDB();
    const userFound = usersDB.find(u => u.email === email);
    
    if (!userFound) {
      // ❌ KASUS 1: Email tidak ditemukan
      message.error({
        content: <span style={{ fontFamily: 'Poppins' }}>
                   <LockOutlined style={{ marginRight: 8 }} /> AKUN TIDAK DITEMUKAN. Silakan Sign Up terlebih dahulu.
                 </span>,
        style: { marginTop: '10vh' }
      });
      return false;
    }

    if (userFound.password !== password) {
       // ❌ KASUS 2: Password salah
       message.error({
        content: <span style={{ fontFamily: 'Poppins' }}>
                   <LockOutlined style={{ marginRight: 8 }} /> Password salah! Silakan coba lagi.
                 </span>,
        style: { marginTop: '10vh' }
      });
      return false;
    }


    // ✅ LOGIN SUKSES
    setUser(userFound);
    localStorage.setItem('sora_current_session', JSON.stringify(userFound));
    
    message.success({
      content: <span style={{ fontFamily: 'Poppins' }}>
                 <UserOutlined style={{ color: '#d4af37', marginRight: 8 }} /> Selamat datang kembali, {userFound.name}!
               </span>,
      style: { marginTop: '10vh', color: '#000', backgroundColor: '#d4af37' }
    });
    router.push('/'); 
    return true;
  };

  // 3. Register Logic (Memakai Callback untuk kepastian Redirect)
  const register = (name, email, password, onSuccess) => {
    const usersDB = getUsersDB();

    // Cek apakah email sudah terdaftar
    if (usersDB.find(u => u.email === email)) {
      message.warning("Email ini sudah terdaftar! Silakan login.");
      return false;
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      password: password, 
      role: 'member',
      avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=${email}`
    };

    saveUserToDB(newUser); // Simpan ke database simulasi
    
    // ✅ PANGGIL CALLBACK SETELAH PENYIMPANAN SELESAI
    if (onSuccess && typeof onSuccess === 'function') {
      onSuccess();
    }

    return true;
  };

  // 4. Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('sora_current_session');
    message.info("Anda telah logout.");
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);