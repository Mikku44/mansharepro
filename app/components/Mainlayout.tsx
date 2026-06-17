import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

export default function Mainlayout() {
    return (
        <div className="bg-white">
            <Navbar />
            <Outlet />
            {/* Minimalist Footer */}
            <footer className="bg-white border-t border-slate-100 pt-32 pb-10 mt-32 relative overflow-hidden">
  {/* พื้นหลังตกแต่งเล็กน้อยเพื่อให้ดูพรีเมียม */}
  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-50/30 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />

  <div className="max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
      
      {/* Brand Profile Section */}
      <div className="md:col-span-5">
        <div className="flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img 
            src="/favicon.png" 
            alt="Mansharepro Logo" 
            className="w-10 h-10 object-contain shadow-sm"
          />
          <span className="text-2xl font-black tracking-tighter text-slate-900">
            แมนแชร์<span className="text-orange-500">โปร</span>
          </span>
        </div>
        <p className="text-slate-500 max-w-sm leading-loose font-medium text-[15px] mb-8">
          แหล่งรวมโปรโมชันและดีลสินค้าที่คัดสรรมาแล้วว่า "ลดจริง" จากทุกแพลตฟอร์ม เพื่อช่วยให้คุณไม่พลาดทุกโอกาสในการประหยัดในแบบ Smart Shopper
        </p>
        
        
      </div>

      {/* Navigation Links Group */}
      <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-orange-500 mb-8">Explore</h4>
          <ul className="space-y-5 text-[14px] font-bold text-slate-500">
            <li><a href="/" className="hover:text-slate-900 transition-colors">หน้าหลัก</a></li>
            <li><a href="/blog" className="hover:text-slate-900 transition-colors">บทความดีลเด็ด</a></li>
            <li><a href="/about" className="hover:text-slate-900 transition-colors">รู้จักเรา</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-orange-500 mb-8">Categories</h4>
          <ul className="space-y-5 text-[14px] font-bold text-slate-500">
            <li><a href="#" className="hover:text-slate-900 transition-colors">Electronics</a></li>
            <li><a href="#" className="hover:text-slate-900 transition-colors">Fashion</a></li>
            <li><a href="#" className="hover:text-slate-900 transition-colors">Home & Living</a></li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-orange-500 mb-8">Contact</h4>
          <ul className="space-y-5 text-[14px] font-bold text-slate-500">
            <li className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 uppercase">Email Us</span>
              <a href="mailto:hello@mansharepro.com" className="hover:text-slate-900 transition-colors">hello@mansharepro.com</a>
            </li>
            <li><a href="/privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </div>

    {/* Bottom Footer */}
    <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase">
        © {new Date().getFullYear()} แมนแชร์โปร. สงวนลิขสิทธิ์ทุกประการ.
      </p>
      
      {/* Back to Top หรือ Extra Info */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="text-[11px] font-black uppercase tracking-widest text-slate-900 hover:text-orange-500 transition-colors"
      >
        Back to top ↑
      </button>
    </div>
  </div>
</footer>
        </div>
    )
}
