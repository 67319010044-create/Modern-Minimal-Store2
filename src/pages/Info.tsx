import React, { ReactNode, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Globe, CreditCard, CheckCircle2 } from 'lucide-react';

export default function Info() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  // Profile State
  const [profile, setProfile] = useState({
    name: 'สมชาย ใจดี',
    email: 'somchai.j@example.com',
    phone: '081-234-5678'
  });

  useEffect(() => {
    const savedProfile = localStorage.getItem('user_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('user_profile', JSON.stringify(profile));
    // Manually dispatch storage event for same-window updates
    window.dispatchEvent(new Event('storage'));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const INFO_CONTENT: Record<string, { title: string; content: ReactNode }> = {
    'about': {
      title: 'เกี่ยวกับเรา',
      content: (
        <div className="space-y-4 text-slate-600 leading-relaxed">
          <p>ยินดีต้อนรับสู่ <strong>MODERN</strong> ร้านค้าออนไลน์ที่คัดสรรเฉพาะสินค้าไลฟ์สไตล์ที่ทันสมัยและมีคุณภาพดีที่สุดสำหรับคุณ</p>
          <p>เราเริ่มต้นด้วยความเชื่อที่ว่า "การใช้ชีวิตที่ดีเริ่มต้นที่บ้าน" เราจึงมุ่งมั่นค้นหาสินค้าที่ผสมผสานระหว่างดีไซน์ที่สวยงามและฟังก์ชันการใช้งานที่ยอดเยี่ยม ไม่ว่าจะเป็นเฟอร์นิเจอร์ อุปกรณ์เทคโนโลยี หรือของตกแต่งบ้าน</p>
          <p>ทีมงานของเราใส่ใจในทุกรายละเอียด ตั้งแต่การคัดเลือกซัพพลายเออร์ไปจนถึงการส่งมอบสินค้าถึงมือคุณ เพื่อให้มั่นใจว่าคุณจะได้รับประสบการณ์การช้อปปิ้งที่ดีที่สุด</p>
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 mt-8">
            <h4 className="font-bold text-primary mb-2">วิสัยทัศน์ของเรา</h4>
            <p className="text-sm">เป็นผู้นำด้านการจัดจำหน่ายสินค้าไลฟ์สไตล์ที่ช่วยยกระดับคุณภาพชีวิตของผู้คนผ่านดีไซน์และนวัตกรรม</p>
          </div>
        </div>
      )
    },
    'contact': {
      title: 'ติดต่อเรา',
      content: (
        <div className="space-y-6">
          <p className="text-slate-600">หากคุณมีข้อสงสัยหรือต้องการความช่วยเหลือ ทีมบริการลูกค้าของเราพร้อมดูแลคุณเสมอ</p>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
              <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-900">อีเมล</p>
                <p className="text-sm text-slate-500">support@modernstore.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
              <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-900">เบอร์โทรศัพท์</p>
                <p className="text-sm text-slate-500">02-123-4567 (จันทร์-ศุกร์ 09:00 - 18:00)</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
              <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-900">ที่อยู่</p>
                <p className="text-sm text-slate-500">123 อาคารโมเดิร์น ชั้น 15 ถนนสุขุมวิท แขวงคลองเตย เขตวัฒนา กรุงเทพฯ 10110</p>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <h4 className="font-bold text-slate-900 mb-4">ส่งข้อความถึงเรา</h4>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 3000);
              (e.target as HTMLFormElement).reset();
            }}>
              <input type="text" placeholder="ชื่อของคุณ" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none" required />
              <input type="email" placeholder="อีเมลของคุณ" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none" required />
              <textarea placeholder="ข้อความของคุณ" rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none" required></textarea>
              <button className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">ส่งข้อความ</button>
            </form>
          </div>
        </div>
      )
    },
    'terms': {
      title: 'เงื่อนไขการใช้งาน',
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <h4 className="font-bold text-slate-900 text-base">1. การยอมรับเงื่อนไข</h4>
          <p>การเข้าถึงและใช้งานเว็บไซต์นี้ถือว่าคุณยอมรับข้อกำหนดและเงื่อนไขเหล่านี้ทั้งหมด หากคุณไม่เห็นด้วยกับส่วนใดส่วนหนึ่ง โปรดหยุดการใช้งานเว็บไซต์ทันที</p>
          
          <h4 className="font-bold text-slate-900 text-base">2. การสั่งซื้อสินค้า</h4>
          <p>เมื่อคุณทำการสั่งซื้อสินค้าผ่านเว็บไซต์ ถือว่าคุณยืนยันว่าข้อมูลที่ให้ไว้เป็นความจริงและถูกต้อง เราขอสงวนสิทธิ์ในการยกเลิกคำสั่งซื้อในกรณีที่พบความผิดปกติของข้อมูลหรือสินค้าหมดสต็อก</p>
          
          <h4 className="font-bold text-slate-900 text-base">3. ราคาสินค้าและการชำระเงิน</h4>
          <p>ราคาสินค้าที่แสดงเป็นราคาสุทธิรวมภาษีมูลค่าเพิ่มแล้ว (ถ้ามี) เราขอสงวนสิทธิ์ในการเปลี่ยนแปลงราคาโดยไม่ต้องแจ้งให้ทราบล่วงหน้า</p>
          
          <h4 className="font-bold text-slate-900 text-base">4. ทรัพย์สินทางปัญญา</h4>
          <p>เนื้อหาทั้งหมดบนเว็บไซต์นี้ รวมถึงข้อความ รูปภาพ โลโก้ และซอฟต์แวร์ เป็นทรัพย์สินของ MODERN และได้รับความคุ้มครองตามกฎหมายลิขสิทธิ์</p>
        </div>
      )
    },
    'privacy': {
      title: 'นโยบายความเป็นส่วนตัว',
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <h4 className="font-bold text-slate-900 text-base">1. ข้อมูลที่เราเก็บรวบรวม</h4>
          <p>เราเก็บรวบรวมข้อมูลส่วนบุคคลที่คุณให้ไว้เมื่อสมัครสมาชิก สั่งซื้อสินค้า หรือติดต่อเรา เช่น ชื่อ ที่อยู่ อีเมล และเบอร์โทรศัพท์</p>
          
          <h4 className="font-bold text-slate-900 text-base">2. การใช้ข้อมูล</h4>
          <p>เราใช้ข้อมูลของคุณเพื่อดำเนินการตามคำสั่งซื้อ ปรับปรุงการให้บริการ และแจ้งข่าวสารโปรโมชั่นที่คุณอาจสนใจ (คุณสามารถยกเลิกการรับข่าวสารได้ตลอดเวลา)</p>
          
          <h4 className="font-bold text-slate-900 text-base">3. การรักษาความปลอดภัย</h4>
          <p>เราใช้มาตรการรักษาความปลอดภัยที่ได้มาตรฐานเพื่อปกป้องข้อมูลส่วนบุคคลของคุณจากการเข้าถึงโดยไม่ได้รับอนุญาต</p>
          
          <h4 className="font-bold text-slate-900 text-base">4. คุกกี้ (Cookies)</h4>
          <p>เว็บไซต์ของเรามีการใช้คุกกี้เพื่อเพิ่มประสิทธิภาพในการใช้งานและจดจำการตั้งค่าของคุณ</p>
        </div>
      )
    },
    'address': {
      title: 'ที่อยู่จัดส่ง',
      content: (
        <div className="space-y-4">
          <div className="p-4 border-2 border-primary bg-primary/5 rounded-2xl relative">
            <div className="absolute top-4 right-4 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-bold">ค่าเริ่มต้น</div>
            <p className="font-bold text-slate-900">สมชาย ใจดี</p>
            <p className="text-sm text-slate-500 mt-1">081-234-5678</p>
            <p className="text-sm text-slate-600 mt-2">123/45 หมู่บ้านสุขใจ ซอย 5 ถนนสุขุมวิท แขวงคลองเตย เขตวัฒนา กรุงเทพฯ 10110</p>
          </div>
          <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-medium hover:border-primary hover:text-primary transition-all">
            + เพิ่มที่อยู่ใหม่
          </button>
        </div>
      )
    },
    'payment': {
      title: 'วิธีการชำระเงิน',
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl shadow-sm">
            <div className="size-12 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
              <CreditCard size={24} className="text-slate-400" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900">Visa •••• 4242</p>
              <p className="text-xs text-slate-500">หมดอายุ 12/25</p>
            </div>
            <div className="size-5 border-2 border-primary rounded-full flex items-center justify-center">
              <div className="size-2.5 bg-primary rounded-full"></div>
            </div>
          </div>
          <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-medium hover:border-primary hover:text-primary transition-all">
            + เพิ่มบัตรเครดิต/เดบิต
          </button>
        </div>
      )
    },
    'notifications': {
      title: 'การแจ้งเตือน',
      content: (
        <div className="space-y-4">
          {[
            { title: 'โปรโมชั่นพิเศษ!', desc: 'ลดสูงสุด 50% สำหรับสินค้าหมวดเฟอร์นิเจอร์ เฉพาะวันนี้เท่านั้น', time: '2 ชม. ที่แล้ว' },
            { title: 'คำสั่งซื้อสำเร็จ', desc: 'คำสั่งซื้อ #ORD-9928 ของคุณได้รับการยืนยันแล้ว', time: '5 ชม. ที่แล้ว' },
            { title: 'สินค้าใหม่มาแล้ว', desc: 'คอลเลกชันฤดูร้อนใหม่ล่าสุด วางจำหน่ายแล้ววันนี้', time: '1 วันที่แล้ว' },
          ].map((n, i) => (
            <div key={i} className="p-4 border-b border-slate-50 last:border-0">
              <div className="flex justify-between items-start mb-1">
                <p className="font-bold text-slate-900">{n.title}</p>
                <span className="text-[10px] text-slate-400">{n.time}</span>
              </div>
              <p className="text-sm text-slate-500">{n.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    'settings': {
      title: 'ตั้งค่าบัญชี',
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">ชื่อ-นามสกุล</label>
              <input 
                type="text" 
                value={profile.name} 
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 mt-1 focus:ring-2 focus:ring-primary/20 outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">อีเมล</label>
              <input 
                type="email" 
                value={profile.email} 
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 mt-1 focus:ring-2 focus:ring-primary/20 outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">เบอร์โทรศัพท์</label>
              <input 
                type="tel" 
                value={profile.phone} 
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 mt-1 focus:ring-2 focus:ring-primary/20 outline-none" 
              />
            </div>
          </div>
          <button 
            onClick={handleSave}
            className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
          >
            บันทึกข้อมูล
          </button>
        </div>
      )
    }
  };

  const data = type ? INFO_CONTENT[type] : null;

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">ไม่พบหน้าที่คุณต้องการ</h2>
        <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">กลับหน้าแรก</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 max-w-md mx-auto relative">
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-emerald-500 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={20} />
          <span className="font-bold">บันทึกข้อมูลสำเร็จ!</span>
        </div>
      )}

      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-700" />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center">{data.title}</h1>
        <div className="w-10"></div>
      </nav>

      <main className="p-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{data.title}</h2>
          {data.content}
        </div>
      </main>
    </div>
  );
}
