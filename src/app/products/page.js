'use client';
import React, { useState, useEffect, useRef } from 'react';
import {
  Row, Col, Card, Button, Select, Input, Pagination, Modal, message, 
  Badge, Rate, Slider, Empty, Tooltip, Tag
} from 'antd';
import {
  ShoppingOutlined, AppstoreOutlined, BarsOutlined, EyeOutlined,
  HeartOutlined, HeartFilled, SearchOutlined, ReloadOutlined, LockOutlined, LoginOutlined
} from '@ant-design/icons';
import { gsap } from 'gsap';
import { useRouter } from 'next/navigation'; // Import Router
import { useCart } from '../context/CartContext'; // Pastikan path import benar
import { useAuth } from '../context/AuthContext'; 
import productsData from '../utils/productsData';

// CONSTANTS (Categories & Sort Options)
const CATEGORIES = [
  { value: 'All', label: 'All Collection' },
  { value: 'Atasan', label: 'Tops' },
  { value: 'Bawahan', label: 'Bottoms' },
  { value: 'Outerwear', label: 'Outerwear' },
  { value: 'Aksesori', label: 'Accessories' },
  { value: 'Footwear', label: 'Footwear' },
];

const SORT_OPTIONS = [
  { value: 'default', label: 'Recommended' },
  { value: 'low', label: 'Price: Low to High' },
  { value: 'high', label: 'Price: High to Low' },
  { value: 'az', label: 'Name: A - Z' },
];

export default function ProductsPage() {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const router = useRouter(); // Init Router buat redirect
  const containerRef = useRef(null);

  // STATES
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [grid, setGrid] = useState(3);
  const [page, setPage] = useState(1);
  const [priceRange, setPriceRange] = useState([0, 2000000]);
  const [wishlist, setWishlist] = useState([]);
  
  // State Modal Quick View
  const [quickItem, setQuickItem] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // ✅ State Modal Peringatan Login (Satpam)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const pageSize = 12;

  // FILTER LOGIC
  const filteredProducts = productsData
    .filter((p) => (category === 'All' ? true : p.category === category))
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      if (sort === 'az') return a.name.localeCompare(b.name);
      return 0;
    });

  const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setSort('default');
    setPriceRange([0, 2000000]);
    setPage(1);
    message.info('Filter has been reset');
  };

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [page, category, sort, priceRange, search]);

  // ============================
  // 🔒 GUARDED ACTIONS (SATPAM)
  // ============================
  
  // Fungsi Cek Auth: Kalau gak login, BUKA MODAL
  const checkAuth = () => {
    if (!user) {
       setIsLoginModalOpen(true); // 🔥 Trigger Modal Satpam
       return false;
    }
    return true;
  };

  const addWithNotify = (item) => {
    // 🛑 CEGAT DI SINI!
    if (!checkAuth()) return; 

    addToCart(item);
    message.success({
      content: (<span><b>{item.name}</b> added to cart ✨</span>),
      style: { marginTop: '10vh' },
      duration: 2,
    });
  };

  const toggleWishlist = (id) => {
    if (!checkAuth()) return; // Cegat juga buat wishlist

    if (wishlist.includes(id)) {
      setWishlist(prev => prev.filter(itemId => itemId !== id));
      message.info('Removed from wishlist');
    } else {
      setWishlist(prev => [...prev, id]);
      message.success('Added to wishlist ❤️');
    }
  };

  return (
    <div style={{ backgroundColor: '#0f0f0f', color: '#fff', minHeight: '100vh', padding: '100px 5%' }}>
      <style jsx global>{`
        .filter-card { background-color: #141414; border: 1px solid #333; border-radius: 12px; padding: 24px; margin-bottom: 40px; }
        .product-card { background-color: #1a1a1a !important; border: 1px solid #2a2a2a !important; border-radius: 16px !important; overflow: hidden; transition: all 0.3s ease; }
        .product-card:hover { transform: translateY(-10px); border-color: #d4af37 !important; box-shadow: 0 10px 30px rgba(212, 175, 55, 0.15); }
        .ant-pagination-item-active { border-color: #d4af37 !important; background: transparent !important; }
        .ant-pagination-item-active a { color: #d4af37 !important; }
        .ant-pagination-item a { color: #666; }
        .ant-select-selector { background-color: #141414 !important; border-color: #333 !important; color: #d4af37 !important; }
        .ant-input-affix-wrapper { background-color: #141414 !important; border-color: #333 !important; color: #fff !important; }
        .ant-input { background-color: transparent !important; color: #fff !important; }
      `}</style>

      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: '3.5rem', color: '#d4af37', margin: 0 }}>
          The Collection
        </h1>
        <p style={{ color: '#888', fontSize: '1.1rem', marginTop: '10px' }}>
          Discover exclusive pieces curated for your elegance.
        </p>
      </div>

      {/* FILTERS */}
      <div className="filter-card">
        <Row gutter={[20, 20]} align="middle">
          <Col xs={24} md={6}>
            <Input prefix={<SearchOutlined style={{ color: '#666' }} />} placeholder="Search..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} size="large" allowClear />
          </Col>
          <Col xs={12} md={4}>
            <Select style={{ width: '100%' }} value={category} onChange={(v) => { setCategory(v); setPage(1); }} options={CATEGORIES} size="large" />
          </Col>
          <Col xs={12} md={4}>
            <Select style={{ width: '100%' }} value={sort} onChange={(v) => { setSort(v); setPage(1); }} options={SORT_OPTIONS} size="large" />
          </Col>
          <Col xs={24} md={6}>
            <div style={{ padding: '0 10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#d4af37', fontSize: '12px', marginBottom: '5px' }}>
                    <span>Rp {priceRange[0].toLocaleString()}</span>
                    <span>Rp {priceRange[1].toLocaleString()}</span>
                </div>
                <Slider range min={0} max={2000000} step={50000} value={priceRange} onChange={(v) => { setPriceRange(v); setPage(1); }} trackStyle={{ backgroundColor: '#d4af37' }} handleStyle={{ borderColor: '#d4af37', backgroundColor: '#000' }} />
            </div>
          </Col>
          <Col xs={24} md={4} style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <Tooltip title="Reset"><Button icon={<ReloadOutlined />} onClick={handleReset} style={{ background: 'transparent', borderColor: '#333', color: '#888' }} /></Tooltip>
            <Button.Group>
              <Button type={grid === 3 ? 'primary' : 'default'} onClick={() => setGrid(3)} icon={<AppstoreOutlined />} style={{ backgroundColor: grid === 3 ? '#d4af37' : 'transparent', borderColor: '#333', color: grid === 3 ? '#000' : '#888' }} />
              <Button type={grid === 4 ? 'primary' : 'default'} onClick={() => setGrid(4)} icon={<BarsOutlined rotate={90} />} style={{ backgroundColor: grid === 4 ? '#d4af37' : 'transparent', borderColor: '#333', color: grid === 4 ? '#000' : '#888' }} />
            </Button.Group>
          </Col>
        </Row>
      </div>

      {/* PRODUCTS GRID */}
      {paginatedProducts.length === 0 ? (
        <div style={{ padding: '100px 0' }}>
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<span style={{ color: '#666' }}>No products found.</span>}>
            <Button type="primary" onClick={handleReset} style={{ backgroundColor: '#d4af37', color: '#000', border: 'none' }}>Clear Filters</Button>
          </Empty>
        </div>
      ) : (
        <div ref={containerRef}>
          <Row gutter={[24, 24]}>
            {paginatedProducts.map((p) => (
              <Col key={p.id} xs={24} sm={12} md={8} lg={24 / grid}>
                <Badge.Ribbon 
                  text={p.stock === 0 ? "Sold Out" : (p.id % 3 === 0 ? "New Arrival" : "")}
                  color={p.stock === 0 ? "#333" : (p.id % 3 === 0 ? "#d4af37" : "transparent")}
                  style={{ display: (p.stock === 0 || p.id % 3 === 0) ? 'block' : 'none' }}
                >
                  <Card
                    hoverable
                    variant="borderless"
                    className="product-card"
                    cover={
                      <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                        <img alt={p.name} src={p.img} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                        
                        <div style={{ position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px', zIndex: 2 }}>
                           <Tooltip title="Quick View">
                              <Button shape="circle" icon={<EyeOutlined />} onClick={() => { setQuickItem(p); setIsQuickViewOpen(true); }} style={{ border: 'none', backgroundColor: 'rgba(255,255,255,0.9)' }} />
                           </Tooltip>
                           <Tooltip title={wishlist.includes(p.id) ? "Remove Wishlist" : "Add Wishlist"}>
                              <Button shape="circle" icon={wishlist.includes(p.id) ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />} onClick={() => toggleWishlist(p.id)} style={{ border: 'none', backgroundColor: 'rgba(255,255,255,0.9)' }} />
                           </Tooltip>
                        </div>
                      </div>
                    }
                    bodyStyle={{ padding: '20px', textAlign: 'center' }}
                  >
                    <div style={{ marginBottom: '10px' }}><Tag color="#333" style={{ border: 'none', color: '#888' }}>{p.category}</Tag></div>
                    <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '5px', fontFamily: "'Cinzel', serif", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.name}
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                      <span style={{ color: '#d4af37', fontSize: '1.1rem', fontWeight: 'bold' }}>
                        Rp {p.price.toLocaleString()}
                      </span>
                    </div>
                    
                    <Button 
                      block 
                      disabled={p.stock === 0}
                      // VISUAL: Tetap icon Keranjang (Biar Estetik)
                      icon={<ShoppingOutlined />} 
                      onClick={() => addWithNotify(p)} // Logic Satpam ada di sini
                      style={{
                        backgroundColor: p.stock === 0 ? '#333' : 'transparent',
                        color: p.stock === 0 ? '#666' : '#d4af37',
                        borderColor: p.stock === 0 ? '#333' : '#d4af37',
                        height: '40px',
                        fontWeight: '600'
                      }}
                      onMouseEnter={(e) => { if(p.stock > 0) { e.currentTarget.style.backgroundColor = '#d4af37'; e.currentTarget.style.color = '#000'; } }}
                      onMouseLeave={(e) => { if(p.stock > 0) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#d4af37'; } }}
                    >
                      {/* VISUAL: Tetap "Add to Cart" */}
                      {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </Button>
                  </Card>
                </Badge.Ribbon>
              </Col>
            ))}
          </Row>

          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <Pagination current={page} pageSize={pageSize} total={filteredProducts.length} onChange={(p) => setPage(p)} showSizeChanger={false} />
          </div>
        </div>
      )}

      {/* === MODAL 1: QUICK VIEW === */}
      <Modal
        open={isQuickViewOpen}
        footer={null}
        onCancel={() => setIsQuickViewOpen(false)}
        centered
        width={800}
        styles={{ content: { backgroundColor: '#141414', border: '1px solid #333', padding: 0, overflow: 'hidden' }, mask: { backdropFilter: 'blur(5px)' } }}
        closeIcon={<span style={{ color: '#fff' }}>×</span>}
      >
        {quickItem && (
          <Row>
            <Col xs={24} md={12}><img src={quickItem.img} alt={quickItem.name} style={{ width: '100%', height: '100%', minHeight: '400px', objectFit: 'cover' }} /></Col>
            <Col xs={24} md={12} style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2 style={{ color: '#d4af37', fontFamily: "'Cinzel', serif", fontSize: '2rem' }}>{quickItem.name}</h2>
              <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '30px' }}>Rp {quickItem.price.toLocaleString()}</h3>
              <Button 
                type="primary" size="large" icon={<ShoppingOutlined />} 
                onClick={() => { 
                    // 🛑 Satpam Check di Quick View juga
                    if(checkAuth()) { 
                        addWithNotify(quickItem); 
                        setIsQuickViewOpen(false); 
                    } 
                }}
                disabled={quickItem.stock === 0}
                style={{ backgroundColor: '#d4af37', color: '#000', border: 'none', height: '50px', fontWeight: 'bold' }}
              >
                {quickItem.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </Button>
            </Col>
          </Row>
        )}
      </Modal>

      {/* === MODAL 2: PERINGATAN LOGIN (SATPAM) === */}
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
            onClick={() => router.push('/login')}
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