import React from 'react';
import { ArrowLeft, Check, Truck, Package, Copy, Headphones, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

export default function Tracking() {
  const navigate = useNavigate();
  const { currentOrder } = useOrder();

  if (!currentOrder) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
          <Package size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-2">ไม่พบข้อมูลคำสั่งซื้อ</h2>
        <p className="text-slate-500 mb-8">คุณยังไม่มีคำสั่งซื้อที่กำลังดำเนินการ</p>
        <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">
          ไปเลือกซื้อสินค้า
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light pb-24 max-w-md mx-auto">
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-700" />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center">ติดตามสถานะคำสั่งซื้อ</h1>
        <div className="w-10"></div>
      </nav>

      <main>
        {/* Order Header */}
        <div className="p-6 bg-white mb-2">
          <p className="text-sm text-slate-500 mb-1">หมายเลขคำสั่งซื้อ</p>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">{currentOrder.id}</h2>
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase">
              {currentOrder.status === 'shipping' ? 'กำลังจัดส่ง' : 'รอดำเนินการ'}
            </span>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="p-6 bg-white mb-2">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">ความคืบหน้าการจัดส่ง</h3>
          <div className="relative">
            {/* Step 1: Completed */}
            <div className="flex gap-4 mb-8">
              <div className="relative flex flex-col items-center">
                <div className="z-10 flex items-center justify-center size-8 rounded-full bg-primary text-white">
                  <Check size={16} />
                </div>
                <div className="absolute top-8 w-0.5 h-full bg-primary"></div>
              </div>
              <div>
                <p className="font-bold text-slate-900">ชำระเงินเรียบร้อยแล้ว</p>
                <p className="text-sm text-slate-500">{currentOrder.date}</p>
              </div>
            </div>

            {/* Step 2: Active */}
            <div className="flex gap-4 mb-8">
              <div className="relative flex flex-col items-center">
                <div className="z-10 flex items-center justify-center size-8 rounded-full border-2 border-primary bg-white text-primary">
                  <Truck size={18} />
                </div>
                <div className="absolute top-8 w-0.5 h-full bg-slate-200"></div>
              </div>
              <div>
                <p className="font-bold text-primary">กำลังจัดส่ง</p>
                <p className="text-sm text-slate-500">Kerry Express กำลังนำพัสดุไปส่งให้คุณ</p>
              </div>
            </div>

            {/* Step 3: Pending */}
            <div className="flex gap-4">
              <div className="relative flex flex-col items-center">
                <div className="z-10 flex items-center justify-center size-8 rounded-full bg-slate-100 text-slate-400">
                  <Package size={16} />
                </div>
              </div>
              <div>
                <p className="font-bold text-slate-400">จัดส่งสำเร็จ</p>
                <p className="text-sm text-slate-400">คาดว่าจะได้รับสินค้าภายใน 1-2 วัน</p>
              </div>
            </div>
          </div>
        </div>

        {/* Courier Info */}
        <div className="p-6 bg-white mb-2">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500 mb-1">ข้อมูลการจัดส่ง</p>
              <p className="font-bold text-lg">Kerry Express</p>
            </div>
            <div className="size-12 bg-slate-100 rounded-lg flex items-center justify-center text-primary">
              <Truck size={24} />
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500">หมายเลขติดตามพัสดุ:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium text-slate-900">TH1234567890</span>
                <button className="p-1 hover:bg-slate-200 rounded transition-colors text-primary">
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="p-6 bg-white mb-6">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">รายการสินค้า ({currentOrder.items.length})</h3>
          <div className="space-y-4">
            {currentOrder.items.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="size-16 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 line-clamp-1">{item.name}</p>
                  <p className="text-sm text-slate-500">จำนวน: {item.quantity}</p>
                  <p className="text-sm font-bold text-primary mt-1">฿{item.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
            <span className="font-bold text-slate-900">ยอดรวมทั้งหมด</span>
            <span className="font-bold text-primary text-xl">฿{currentOrder.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 space-y-3">
          <button className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
            <Headphones size={20} />
            ติดต่อเจ้าหน้าที่
          </button>
          <button onClick={() => navigate('/')} className="w-full py-4 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-all flex items-center justify-center gap-2">
            <Home size={20} />
            กลับไปหน้าแรก
          </button>
        </div>
      </main>
    </div>
  );
}
