import React, { useState, FormEvent } from 'react';
import { ShoppingBag, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/');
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
        <nav>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors pr-2">Help</a>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold tracking-tight mb-2">ยินดีต้อนรับกลับมา</h1>
            <p className="text-slate-500">กรุณาเข้าสู่ระบบเพื่อดำเนินการต่อ</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="email">
                อีเมล
              </label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400"
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                  รหัสผ่าน
                </label>
                <a href="#" className="text-xs font-semibold text-primary hover:underline">
                  ลืมรหัสผ่าน?
                </a>
              </div>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  className="w-full pl-12 pr-12 py-3.5 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-1">
              <input className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" id="remember" type="checkbox" />
              <label className="text-sm text-slate-600" htmlFor="remember">จดจำฉันในระบบ</label>
            </div>

            <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98]" type="submit">
              เข้าสู่ระบบ
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-500">หรือดำเนินการต่อด้วย</span>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
              <span className="text-sm font-medium">Google</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <img src="https://www.facebook.com/favicon.ico" className="w-4 h-4" alt="Facebook" />
              <span className="text-sm font-medium">Facebook</span>
            </button>
          </div>

          <p className="text-center mt-10 text-sm text-slate-600">
            ยังไม่มีบัญชี? 
            <Link to="/register" className="font-bold text-primary hover:underline ml-1">สร้างบัญชีใหม่</Link>
          </p>
        </div>
      </main>

      <footer className="p-6 text-center text-xs text-slate-400">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</a>
          <a href="#" className="hover:text-primary transition-colors">เงื่อนไขการใช้งาน</a>
          <a href="#" className="hover:text-primary transition-colors">ช่วยเหลือ</a>
        </div>
        <p>© 2024 Lumina E-commerce. สงวนลิขสิทธิ์ทั้งหมด</p>
      </footer>
    </div>
  );
}
