import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, QrCode, Truck, ReceiptText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrder();
  const [paymentMethod, setPaymentMethod] = useState('credit');

  const handleConfirmOrder = () => {
    const finalPrice = totalPrice * 1.07;
    placeOrder(cart, finalPrice);
    clearCart();
    navigate('/tracking');
  };

  const finalPrice = totalPrice * 1.07;

  return (
    <div className="min-h-screen bg-background-light pb-24 max-w-md mx-auto">
      <header className="sticky top-0 z-10 flex items-center bg-white/80 backdrop-blur-md p-4 border-b border-primary/10">
        <button onClick={() => navigate(-1)} className="text-slate-900 p-2 hover:bg-primary/10 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center mr-10">ชำระเงิน</h1>
      </header>

      <main className="p-4 space-y-6">
        {/* Shipping Address Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin size={20} className="text-primary" />
            <h2 className="text-base font-bold">ที่อยู่ในการจัดส่ง</h2>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-primary/5 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">ชื่อ-นามสกุล</label>
              <input 
                className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-3 text-sm" 
                placeholder="กรอกชื่อ-นามสกุล" 
                type="text"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">เบอร์โทรศัพท์</label>
              <input 
                className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-3 text-sm" 
                placeholder="08X-XXX-XXXX" 
                type="tel"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">ที่อยู่</label>
              <textarea 
                className="w-full rounded-lg border-slate-200 bg-slate-50 focus:ring-primary focus:border-primary px-4 py-3 text-sm min-h-[100px] resize-none" 
                placeholder="บ้านเลขที่, ถนน, แขวง, เขต, จังหวัด"
              ></textarea>
            </div>
          </div>
        </section>

        {/* Payment Method Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <CreditCard size={20} className="text-primary" />
            <h2 className="text-base font-bold">วิธีการชำระเงิน</h2>
          </div>
          <div className="space-y-2">
            <label 
              className={`flex items-center gap-4 p-4 bg-white rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'credit' ? 'border-primary' : 'border-transparent'
              }`}
              onClick={() => setPaymentMethod('credit')}
            >
              <input 
                type="radio" 
                name="payment" 
                checked={paymentMethod === 'credit'} 
                onChange={() => {}}
                className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" 
              />
              <div className="flex items-center gap-3 flex-1">
                <CreditCard size={20} className="text-primary" />
                <span className="text-sm font-medium">บัตรเครดิต / เดบิต</span>
              </div>
            </label>

            <label 
              className={`flex items-center gap-4 p-4 bg-white rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'qr' ? 'border-primary' : 'border-transparent'
              }`}
              onClick={() => setPaymentMethod('qr')}
            >
              <input 
                type="radio" 
                name="payment" 
                checked={paymentMethod === 'qr'} 
                onChange={() => {}}
                className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" 
              />
              <div className="flex items-center gap-3 flex-1">
                <QrCode size={20} className="text-primary" />
                <span className="text-sm font-medium">Thai QR Payment</span>
              </div>
            </label>

            <label 
              className={`flex items-center gap-4 p-4 bg-white rounded-xl border-2 cursor-pointer transition-all ${
                paymentMethod === 'cod' ? 'border-primary' : 'border-transparent'
              }`}
              onClick={() => setPaymentMethod('cod')}
            >
              <input 
                type="radio" 
                name="payment" 
                checked={paymentMethod === 'cod'} 
                onChange={() => {}}
                className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" 
              />
              <div className="flex items-center gap-3 flex-1">
                <Truck size={20} className="text-primary" />
                <span className="text-sm font-medium">ชำระเงินปลายทาง (COD)</span>
              </div>
            </label>
          </div>
        </section>

        {/* Order Summary */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ReceiptText size={20} className="text-primary" />
            <h2 className="text-base font-bold">สรุปคำสั่งซื้อ</h2>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-primary/5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">ราคารวม</span>
              <span className="font-medium">฿{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">ค่าจัดส่ง</span>
              <span className="font-medium text-green-600">ฟรี</span>
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
              <span className="font-bold">ยอดชำระทั้งหมด</span>
              <span className="text-xl font-bold text-primary">฿{finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto z-20">
        <button 
          onClick={handleConfirmOrder}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 active:scale-[0.98]"
        >
          ยืนยันคำสั่งซื้อ
        </button>
      </div>
    </div>
  );
}
