import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ALL_PRODUCTS } from '../data/products';

const CATEGORIES = ['ทั้งหมด', 'เฟอร์นิเจอร์', 'เทคโนโลยี', 'แฟชั่น', 'ของแต่งบ้าน'];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด');
  
  const searchQuery = searchParams.get('q') || '';

  const filteredProducts = useMemo(() => {
    let filtered = ALL_PRODUCTS;

    if (activeCategory !== 'ทั้งหมด') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
  };

  return (
    <div className="pb-24">
      {/* Hero Banner */}
      <header className="p-4 lg:p-8">
        <div 
          className="relative overflow-hidden rounded-3xl aspect-[16/9] lg:aspect-[21/9] flex flex-col justify-center items-start p-8 lg:p-16 bg-slate-800 shadow-xl"
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2000&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="max-w-xl space-y-4">
            <h2 className="text-white text-3xl lg:text-6xl font-black leading-tight">
              เปลี่ยนบ้านให้เป็น <br />
              <span className="text-primary">สวรรค์แห่งการพักผ่อน</span>
            </h2>
            <p className="text-white/80 text-sm lg:text-lg max-w-md">
              ค้นพบเฟอร์นิเจอร์และเทคโนโลยีที่ตอบโจทย์ชีวิตยุคใหม่ พร้อมโปรโมชั่นสุดพิเศษสำหรับคุณโดยเฉพาะ
            </p>
            <div className="pt-4">
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 lg:px-10 lg:py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 active:scale-95"
              >
                ช้อปเลยตอนนี้
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <section className="py-2">
        <div className="flex gap-3 overflow-x-auto px-4 hide-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <main id="products" className="p-4">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Search size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium">ไม่พบสินค้าที่คุณต้องการ</p>
            <p className="text-sm">ลองค้นหาด้วยคำอื่น หรือเลือกหมวดหมู่อื่นดูนะครับ</p>
            <button 
              onClick={() => {
                setSearchParams({});
                setActiveCategory('ทั้งหมด');
              }}
              className="mt-6 text-primary font-bold hover:underline"
            >
              ล้างการค้นหาทั้งหมด
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 p-8 mt-12">
        <div className="flex flex-col items-center gap-6">
          <div className="text-primary font-bold text-2xl tracking-tight">MODERN</div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-slate-600">
            <Link to="/info/about" className="hover:text-primary">เกี่ยวกับเรา</Link>
            <Link to="/info/contact" className="hover:text-primary">ติดต่อเรา</Link>
            <Link to="/info/terms" className="hover:text-primary">เงื่อนไขการใช้งาน</Link>
            <Link to="/info/privacy" className="hover:text-primary">นโยบายความเป็นส่วนตัว</Link>
          </div>
          <p className="text-xs text-slate-400 text-center">© 2024 ร้านค้าเฟอร์นิเจอร์และไลฟ์สไตล์สมัยใหม่. สงวนลิขสิทธิ์.</p>
        </div>
      </footer>
    </div>
  );
}
