import React, { useState, FormEvent, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X, ChevronRight, Package, Heart, LogOut, Settings, HelpCircle } from 'lucide-react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ALL_PRODUCTS } from '../data/products';

export default function Navbar() {
  const { totalItems } = useCart();
  const [searchParams] = useSearchParams();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const navigate = useNavigate();
  const location = useLocation();
  const [userName, setUserName] = useState('สมชาย');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const updateName = () => {
      const savedProfile = localStorage.getItem('user_profile');
      if (savedProfile) {
        const data = JSON.parse(savedProfile);
        if (data.name) {
          const firstName = data.name.split(' ')[0];
          setUserName(firstName);
        }
      }
    };

    updateName();
    window.addEventListener('storage', updateName);
    return () => window.removeEventListener('storage', updateName);
  }, [location.pathname]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    } else {
      navigate('/');
    }
  };

  const handleInputChange = (val: string) => {
    setSearchQuery(val);
    // If we are on home page, we can update URL live for better UX
    if (window.location.pathname === '/') {
      if (val.trim()) {
        navigate(`/?q=${encodeURIComponent(val.trim())}`, { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  };

  const searchResults = searchQuery.trim() 
    ? ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleProductClick = (id: string) => {
    navigate(`/product/${id}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const menuItems = [
    { icon: Package, label: 'คำสั่งซื้อของฉัน', path: '/tracking' },
    { icon: Heart, label: 'รายการโปรด', path: '/favorites' },
    { icon: User, label: 'ข้อมูลส่วนตัว', path: '/profile' },
    { icon: Settings, label: 'ตั้งค่า', path: '#' },
    { icon: HelpCircle, label: 'ศูนย์ช่วยเหลือ', path: '#' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-primary font-bold text-2xl tracking-tight">MODERN</Link>
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-primary transition-colors">หน้าหลัก</Link>
              <Link to="/favorites" className="hover:text-primary transition-colors">รายการโปรด</Link>
              <Link to="/tracking" className="hover:text-primary transition-colors">ติดตามคำสั่งซื้อ</Link>
            </div>
          </div>
          
          <div className="flex items-center gap-2 lg:gap-4">
            <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-slate-100 rounded-full px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <Search size={18} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="ค้นหาสินค้า..." 
                className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2"
                value={searchQuery}
                onChange={(e) => handleInputChange(e.target.value)}
              />
            </form>
            
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="lg:hidden text-slate-700 hover:text-primary transition-colors p-2"
            >
              <Search size={20} />
            </button>
            
            <Link to="/cart" className="relative text-slate-700 hover:text-primary transition-colors p-2">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            
            <div className="hidden lg:block h-6 w-px bg-slate-200 mx-2" />
            
            <Link to="/profile" className="hidden lg:flex items-center gap-2 text-slate-700 hover:text-primary transition-colors">
              <div className="size-8 bg-slate-100 rounded-full flex items-center justify-center">
                <User size={18} />
              </div>
              <span className="text-sm font-medium">{userName}</span>
            </Link>

            <button 
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden text-slate-700 hover:text-primary transition-colors p-2"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] bg-white p-4 flex flex-col">
          <div className="max-w-2xl mx-auto w-full flex flex-col h-full">
            <div className="flex items-center gap-4 mb-6">
              <form onSubmit={handleSearch} className="flex-1 relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  autoFocus
                  type="text"
                  placeholder="ค้นหาสินค้า..."
                  value={searchQuery}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-primary/20"
                />
              </form>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-slate-500"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
            {searchQuery.trim() === '' ? (
              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">คำค้นหายอดนิยม</p>
                <div className="flex flex-wrap gap-2">
                  {['เก้าอี้', 'หูฟัง', 'โซฟา', 'รองเท้า', 'โคมไฟ'].map(tag => (
                    <button 
                      key={tag}
                      onClick={() => handleInputChange(tag)}
                      className="px-4 py-2 bg-slate-100 rounded-lg text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ผลการค้นหา ({searchResults.length})</p>
                {searchResults.length > 0 ? (
                  <div className="space-y-3">
                    {searchResults.map(product => (
                      <button 
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        className="w-full flex items-center gap-4 p-2 hover:bg-slate-50 rounded-xl transition-colors text-left"
                      >
                        <div className="size-14 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{product.name}</p>
                          <p className="text-sm text-primary font-bold">฿{product.price.toLocaleString()}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-center py-12 text-slate-400">ไม่พบสินค้าที่คุณค้นหา</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Side Menu Drawer */}
      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/40 z-[70] backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-3/4 max-w-[300px] bg-white z-[80] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 bg-primary text-white">
              <div className="flex justify-between items-start mb-6">
                <div className="size-16 bg-white/20 rounded-full flex items-center justify-center border border-white/30">
                  <User size={32} />
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-1 hover:bg-white/10 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <h3 className="font-bold text-lg">{userName}</h3>
              <p className="text-white/70 text-sm">สมาชิกทั่วไป</p>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link 
                    key={idx}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Icon size={20} className="text-slate-400" />
                      <span className="font-medium text-slate-700">{item.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-slate-300" />
                  </Link>
                );
              })}
            </div>

            <div className="p-6 border-t border-slate-100">
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate('/login');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors"
              >
                <LogOut size={20} />
                ออกจากระบบ
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
