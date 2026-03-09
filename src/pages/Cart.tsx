import React from 'react';
import { Trash2, Plus, Minus, ArrowLeft, ShieldCheck, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
          <ArrowLeft size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-2">ตะกร้าของคุณยังว่างอยู่</h2>
        <p className="text-slate-500 mb-8">เลือกสินค้าที่คุณชอบแล้วกลับมาใหม่นะ</p>
        <Link to="/" className="bg-primary text-white px-8 py-3 rounded-xl font-bold">
          ไปเลือกซื้อสินค้า
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">ตะกร้าสินค้า</h2>
          <p className="text-slate-500 mt-1">คุณมีสินค้า {cart.length} รายการในตะกร้า</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="space-y-4 mb-8">
              {cart.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex gap-4 border border-slate-100">
                  <div className="w-24 h-24 flex-shrink-0 bg-slate-100 rounded-lg overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-slate-900 text-sm line-clamp-1">{item.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{item.color || 'สีพื้นฐาน'}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="mt-auto flex justify-between items-center">
                      <p className="font-bold text-primary">฿{item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 hover:text-primary"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-medium w-4 text-center text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-white shadow-sm text-slate-600 hover:text-primary"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/" className="flex items-center justify-center lg:justify-start gap-2 text-primary font-semibold hover:underline py-4">
              <ArrowLeft size={18} />
              <span>กลับไปเลือกสินค้า</span>
            </Link>
          </div>

          <div className="lg:w-96">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
              <h3 className="text-lg font-bold mb-6 text-slate-900">สรุปรายการสั่งซื้อ</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600 text-sm">
                  <span>ราคารวมสินค้า</span>
                  <span>฿{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-sm">
                  <span>ภาษีมูลค่าเพิ่ม (7%)</span>
                  <span>฿{(totalPrice * 0.07).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-sm">
                  <span>ค่าจัดส่ง</span>
                  <span className="text-green-600 font-medium">ฟรี</span>
                </div>
                <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
                  <span className="font-bold text-slate-900 text-lg">ยอดชำระทั้งหมด</span>
                  <span className="font-bold text-primary text-2xl">฿{(totalPrice * 1.07).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                <span>ดำเนินการชำระเงิน</span>
                <CreditCard size={20} />
              </button>
              
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] text-slate-400 justify-center">
                  <ShieldCheck size={14} />
                  <span>ชำระเงินอย่างปลอดภัยด้วยระบบ SSL</span>
                </div>
                <div className="flex justify-center gap-4 grayscale opacity-50">
                  <div className="h-6 w-10 bg-slate-200 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                  <div className="h-6 w-10 bg-slate-200 rounded flex items-center justify-center text-[8px] font-bold">MASTER</div>
                  <div className="h-6 w-10 bg-slate-200 rounded flex items-center justify-center text-[8px] font-bold">PROMPT PAY</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
