import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, ShieldCheck, Truck } from 'lucide-react';
import { useCart, Product } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { ALL_PRODUCTS } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  
  const product = ALL_PRODUCTS.find(p => p.id === id);
  const activeFavorite = product ? isFavorite(product.id) : false;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <h2 className="text-xl font-bold mb-4">ไม่พบสินค้า</h2>
        <button onClick={() => navigate('/')} className="text-primary font-bold">กลับหน้าหลัก</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header - Mobile only or simplified for desktop */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md flex items-center justify-between p-4 lg:px-8 max-w-7xl mx-auto w-full">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-slate-100 rounded-full"><Share2 size={20} /></button>
          <button 
            onClick={() => toggleFavorite(product)}
            className={`p-2 rounded-full transition-colors ${activeFavorite ? 'text-red-500 bg-red-50' : 'hover:bg-slate-100'}`}
          >
            <Heart size={20} fill={activeFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="lg:flex-1">
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden shadow-inner">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:flex-1 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <p className="text-primary text-sm font-bold uppercase tracking-wider">{product.category}</p>
                <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-600 px-2 py-1 rounded-lg">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold">4.8</span>
                </div>
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">{product.name}</h1>
              <p className="text-4xl font-bold text-primary">฿{product.price.toLocaleString()}</p>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="font-bold text-lg mb-3">รายละเอียดสินค้า</h3>
              <p className="text-slate-600 leading-relaxed">
                สินค้าคุณภาพพรีเมียม ออกแบบมาเพื่อความสวยงามและการใช้งานที่ลงตัว 
                วัสดุคัดสรรพิเศษเพื่อความทนทานและสัมผัสที่เหนือระดับ 
                เหมาะสำหรับการตกแต่งบ้านสไตล์โมเดิร์นหรือการใช้งานในชีวิตประจำวัน
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <ShieldCheck className="text-primary" size={28} />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">การรับประกัน</p>
                  <p className="text-sm font-bold">1 ปีเต็ม</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Truck className="text-primary" size={28} />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">การจัดส่ง</p>
                  <p className="text-sm font-bold">ส่งฟรีทั่วไทย</p>
                </div>
              </div>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex gap-4 pt-8">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                เพิ่มลงตะกร้า
              </button>
              <button 
                onClick={() => {
                  addToCart(product);
                  navigate('/cart');
                }}
                className="flex-1 bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 active:scale-95 transition-all"
              >
                ซื้อเลย
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Action */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-100 z-50 flex gap-4">
        <button 
          onClick={() => navigate('/cart')}
          className="p-4 border border-slate-200 rounded-xl text-slate-600 relative bg-white"
        >
          <ShoppingCart size={24} />
          {/* Badge could be added here too */}
        </button>
        <button 
          onClick={() => addToCart(product)}
          className="flex-1 bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
        >
          เพิ่มลงตะกร้า
        </button>
      </div>
    </div>
  );
}
