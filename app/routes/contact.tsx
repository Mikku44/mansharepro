import type { Route } from "./+types/contact";
import { Mail, Clock, MapPin, Send } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ติดต่อทีมงาน - Mansharepro" },
    { name: "description", content: "ติดต่อทีมงาน Mansharepro" },
  ];
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">
      {/* Header Section */}
      <section className="pt-24 pb-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-orange-500 text-white text-[11px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-lg mb-8 shadow-xl shadow-orange-500/20">
             Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">
             ติดต่อทีมงาน
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
             เรายินดีรับฟังทุกความเห็นและข้อเสนอแนะ เพื่อพัฒนาแพลตฟอร์มให้ดียิ่งขึ้นสำหรับคุณ
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">ช่องทางการติดต่อ</h2>
              <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
                หากคุณมีข้อสงสัยเกี่ยวกับโปรโมชั่น หรือต้องการความช่วยเหลือ สามารถติดต่อเราได้ผ่านช่องทางด้านล่างนี้
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 p-8 bg-[#F9FAFB] rounded-[32px] border border-slate-50 group hover:border-orange-500 transition-colors">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-orange-500 transition-colors">
                  <Mail className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Email Support</h3>
                  <a
                    href="mailto:contact@mansharepro.com"
                    className="text-xl font-bold text-slate-900 hover:text-orange-500 transition-colors"
                  >
                    contact@mansharepro.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6 p-8 bg-[#F9FAFB] rounded-[32px] border border-slate-50 group hover:border-orange-500 transition-colors">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-orange-500 transition-colors">
                  <Clock className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Working Hours</h3>
                  <p className="text-xl font-bold text-slate-900">
                    จันทร์ - ศุกร์: 9:00 - 18:00 น.
                  </p>
                  <p className="text-[14px] font-bold text-slate-400">เสาร์ - อาทิตย์: ปิดทำการ</p>
                </div>
              </div>

              <div className="flex items-start gap-6 p-8 bg-[#F9FAFB] rounded-[32px] border border-slate-50 group hover:border-orange-500 transition-colors">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-orange-500 transition-colors">
                  <MapPin className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Location</h3>
                  <p className="text-xl font-bold text-slate-900">
                    Bangkok, Thailand
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.05)] border border-slate-100 p-10 md:p-16">
            <h2 className="text-2xl font-black text-slate-900 mb-10 tracking-tight">ส่งข้อความถึงเรา</h2>
            
            <form className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    placeholder="hello@world.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all resize-none"
                  placeholder="Your message details..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-5 px-8 rounded-full hover:bg-slate-900 transition-all font-black uppercase tracking-widest text-[14px] flex items-center justify-center gap-3 shadow-xl shadow-orange-500/20 active:scale-[0.98]"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
