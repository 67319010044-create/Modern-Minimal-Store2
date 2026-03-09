import React, { useState, useEffect } from 'react';
import { User, Settings, CreditCard, MapPin, Bell, LogOut, ChevronRight, Package, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: 'สมชาย ใจดี',
    email: 'somchai.j@example.com'
  });

  useEffect(() => {
    const updateProfile = () => {
      const savedProfile = localStorage.getItem('user_profile');
      if (savedProfile) {
        const data = JSON.parse(savedProfile);
        setProfile({
          name: data.name || 'สมชาย ใจดี',
          email: data.email || 'somchai.j@example.com'
        });
      }
    };

    updateProfile();
    window.addEventListener('storage', updateProfile);
    return () => window.removeEventListener('storage', updateProfile);
  }, []);

  const menuItems = [
    { icon: Package, label: 'คำสั่งซื้อของฉัน', path: '/tracking' },
    { icon: MapPin, label: 'ที่อยู่จัดส่ง', path: '/info/address' },
    { icon: CreditCard, label: 'วิธีการชำระเงิน', path: '/info/payment' },
    { icon: Bell, label: 'การแจ้งเตือน', path: '/info/notifications' },
    { icon: Settings, label: 'ตั้งค่าบัญชี', path: '/info/settings' },
  ];

  return (
    <div className="min-h-screen bg-background-light pb-24 max-w-md mx-auto relative">
      {/* Header */}
      <div className="bg-primary p-8 pt-12 rounded-b-[40px] text-white relative">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex items-center gap-4 mb-6 mt-4">
          <div className="size-20 bg-white/20 backdrop-blur-md rounded-full border-2 border-white/50 flex items-center justify-center overflow-hidden">
            <User size={40} />
          </div>
          <div>
            <h1 className="text-xl font-bold">{profile.name}</h1>
            <p className="text-white/70 text-sm">{profile.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl">
            <p className="text-lg font-bold">12</p>
            <p className="text-[10px] uppercase tracking-wider opacity-70">คำสั่งซื้อ</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl">
            <p className="text-lg font-bold">5</p>
            <p className="text-[10px] uppercase tracking-wider opacity-70">คูปอง</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl">
            <p className="text-lg font-bold">240</p>
            <p className="text-[10px] uppercase tracking-wider opacity-70">แต้มสะสม</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="p-6 space-y-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link 
                key={idx} 
                to={item.path}
                className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors ${
                  idx !== menuItems.length - 1 ? 'border-b border-slate-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="font-medium text-slate-700">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
              </Link>
            );
          })}
        </div>

        <button 
          onClick={() => navigate('/login')}
          className="w-full flex items-center justify-center gap-2 p-4 bg-white text-red-500 font-bold rounded-2xl shadow-sm border border-slate-100 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} />
          ออกจากระบบ
        </button>
      </div>
    </div>
  );
}
