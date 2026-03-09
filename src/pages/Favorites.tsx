import React from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
          <Heart size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-2">ยังไม่มีรายการโปรด</h2>
        <p className="text-slate-500 mb-8">กดรูปหัวใจที่สินค้าที่คุณชอบเพื่อเก็บไว้ที่นี่</p>
        <Link to="/" className="bg-primary text-white px-8 py-3 rounded-xl font-bold">
          ไปเลือกซื้อสินค้า
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 p-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">รายการโปรด</h2>
        <p className="text-slate-500 mt-1">สินค้าที่คุณถูกใจทั้งหมด {favorites.length} รายการ</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
