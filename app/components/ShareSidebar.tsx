import React, { useState } from 'react';
import { Share2, Facebook, Twitter, Linkedin, Link2, Check, Rss } from 'lucide-react';

export default function ShareSidebar() {
  const [copied, setCopied] = useState(false);

  // ดึง URL ของหน้าปัจจุบัน (หรือเปลี่ยนเป็น URL ที่ต้องการเจาะจงได้)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = "เช็คด่วน! ดีลเด็ดและเนื้อหาน่าสนใจ";

  const handleShare = (platform: 'facebook' | 'twitter' | 'linkedin') => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`;
        break;
     
    }
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <aside className="hidden lg:block sticky top-32 h-fit w-80 font-sans">
      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600">
            <Share2 className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">
            แชร์ให้เพื่อน
          </h3>
        </div>

        {/* Share Buttons List */}
        <div className="flex flex-col gap-2.5">
          {/* Facebook */}
          <button 
            onClick={() => handleShare('facebook')}
            className="group w-full flex items-center gap-3.5 p-3.5 bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 rounded-xl text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center transition-transform group-hover:scale-105">
              <Facebook className="w-4 h-4 fill-current" />
            </div>
            <span>Facebook</span>
          </button>

          {/* X / Twitter */}
          <button 
            onClick={() => handleShare('twitter')}
            className="group w-full flex items-center gap-3.5 p-3.5 bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 rounded-xl text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:scale-105">
              {/* ใช้ไอคอน Twitter หรือเปลี่ยนเป็นตัว X ก็ได้ */}
              <Twitter className="w-4 h-4 fill-current" /> 
            </div>
            <span>X (Twitter)</span>
          </button>

         

          {/* Divider */}
          <div className="h-px bg-slate-100 my-2.5" />

          {/* Copy Link Button */}
          <button 
            onClick={handleCopyLink}
            className={`group w-full flex items-center gap-3.5 p-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 border ${
              copied 
                ? "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm shadow-emerald-100" 
                : "bg-white border-slate-200 text-slate-700 hover:border-orange-500 hover:shadow-sm hover:shadow-orange-100"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
              copied ? "bg-emerald-500 text-white" : "bg-orange-50 text-orange-600"
            }`}>
              {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
            </div>
            <span>{copied ? "คัดลอกแล้ว!" : "คัดลอกลิงก์"}</span>
          </button>
        </div>

        {/* Newsletter / RSS Box */}
        <div className="mt-8 p-5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white relative overflow-hidden shadow-md">
          {/* Subtle decorative background glow */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-orange-500/10 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-2">
            <Rss className="w-3.5 h-3.5 text-orange-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400">RSS FEEDS</p>
          </div>
          
          <p className="text-sm font-bold leading-snug mb-3">ไม่พลาดทุกดีลเด็ดและบทความใหม่ก่อนใคร</p>
          
          {/* สมมติว่าใช้ Next.js ให้เปลี่ยนเป็น <Link href="..."> แทนครับ */}
          <a 
            href="/feed.xml" 
            className="inline-flex items-center text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors group"
          >
            สมัครรับข้อมูลตอนนี้
            <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform ml-1">→</span>
          </a>
        </div>

      </div>
    </aside>
  );
}