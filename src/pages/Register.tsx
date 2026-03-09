import React, { useState, FormEvent } from 'react';
import { ArrowLeft, User, Mail, Lock, LockKeyhole, Eye, EyeOff, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-light max-w-md mx-auto">
      <header className="flex items-center justify-between p-4 w-full">
        <div className="flex items-center gap-1">
          <button 
            onClick={() => navigate('/')} 
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600"
            title="กลับหน้าแรก"
          >
            <ArrowLeft size={24} />
          </button>
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary text-white p-1.5 rounded-lg">
              <ShoppingBag size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">Lumina</span>
          </Link>
        </div>
        <h2 className="text-slate-900 text-sm font-bold leading-tight tracking-tight pr-2">สร้างบัญชีใหม่</h2>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-[480px]">
          <div className="mb-8">
            <h1 className="text-slate-900 tracking-light text-[32px] font-bold leading-tight text-left">เข้าร่วมกับเรา</h1>
            <p className="text-slate-600 text-base font-normal leading-normal mt-2">กรอกข้อมูลของคุณเพื่อสร้างบัญชีและเริ่มช้อปปิ้ง</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col w-full">
              <label className="flex flex-col w-full">
                <p className="text-slate-900 text-sm font-medium leading-normal pb-2">ชื่อ-นามสกุล</p>
                <div className="relative">
                  <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    className="flex w-full rounded-lg text-slate-900 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 bg-white focus:border-primary h-14 placeholder:text-slate-400 pl-12 pr-4 text-base font-normal transition-all"
                    placeholder="สมชาย ใจดี"
                    type="text"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-col w-full">
              <label className="flex flex-col w-full">
                <p className="text-slate-900 text-sm font-medium leading-normal pb-2">อีเมล</p>
                <div className="relative">
                  <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    className="flex w-full rounded-lg text-slate-900 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 bg-white focus:border-primary h-14 placeholder:text-slate-400 pl-12 pr-4 text-base font-normal transition-all"
                    placeholder="name@example.com"
                    type="email"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-col w-full">
              <label className="flex flex-col w-full">
                <p className="text-slate-900 text-sm font-medium leading-normal pb-2">รหัสผ่าน</p>
                <div className="relative">
                  <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    className="flex w-full rounded-lg text-slate-900 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 bg-white focus:border-primary h-14 placeholder:text-slate-400 pl-12 pr-12 text-base font-normal transition-all"
                    placeholder="••••••••"
                    type={showPassword ? 'text' : 'password'}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </label>
            </div>

            <div className="flex flex-col w-full">
              <label className="flex flex-col w-full">
                <p className="text-slate-900 text-sm font-medium leading-normal pb-2">ยืนยันรหัสผ่าน</p>
                <div className="relative">
                  <LockKeyhole size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    className="flex w-full rounded-lg text-slate-900 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 bg-white focus:border-primary h-14 placeholder:text-slate-400 pl-12 pr-4 text-base font-normal transition-all"
                    placeholder="••••••••"
                    type="password"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="pt-4">
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 active:scale-[0.98]" type="submit">
                ลงทะเบียน
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-600">
              มีบัญชีอยู่แล้ว? 
              <Link to="/login" className="text-primary font-semibold hover:underline decoration-2 underline-offset-4">เข้าสู่ระบบที่นี่</Link>
            </p>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-4 opacity-50">
            <div className="h-px w-12 bg-slate-300"></div>
            <span className="text-xs uppercase tracking-widest font-bold">การลงทะเบียนที่ปลอดภัย</span>
            <div className="h-px w-12 bg-slate-300"></div>
          </div>
        </div>
      </main>

      <footer className="p-8 text-center text-slate-400 text-sm">
        <p>© 2024 Modern Minimal Store. สงวนลิขสิทธิ์ทั้งหมด</p>
      </footer>
    </div>
  );
}
