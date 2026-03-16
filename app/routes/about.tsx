import type { Route } from "./+types/about";
import { CheckCircle2 } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Mansharepro คือใคร - แมนแชร์โปร" },
    { name: "description", content: "เรียนรู้เกี่ยวกับ Mansharepro และทีมงานของเรา" },
  ];
}

export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">
      {/* Header Section */}
      <section className="pt-24 pb-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-orange-500 text-white text-[11px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-lg mb-8 shadow-xl shadow-orange-500/20">
             Our Mission
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">
            แมนแชร์โปร คือใคร?
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            เราคือกลุ่มคนที่หลงใหลในการค้นหาความคุ้มค่า และต้องการแบ่งปันสิ่งที่ดีที่สุดให้กับทุกคน
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-24">
        <div className="space-y-24">
          {/* Section 1 */}
          <section className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 items-start">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">เกี่ยวกับเรา</h2>
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                <strong>Mansharepro (แมนแชร์โปร)</strong> เป็นแพลตฟอร์มที่มุ่งมั่นในการแชร์โปรโมชันสินค้าจากเว็บ platform ต่างๆ ที่มีโปรคุ้มที่สุด เราคัดสรรเฉพาะดีลที่ดีที่สุด มาให้คุณไม่ต้องเสียเวลาเปรียบเทียบ
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                เราเข้าใจว่าการช้อปปิ้งออนไลน์ในยุคปัจจุบันมีตัวเลือกมากมาย ทำให้คุณอาจพลาดโปรโมชันดีๆ เราจึงทำหน้าที่เป็นเพื่อนคู่คิด ช่วยคุณค้นหาและแชร์เฉพาะโปรที่คุ้มค่าจริงๆ
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-slate-900 rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 blur-[120px]" />
             <div className="relative z-10">
                <h2 className="text-3xl font-black mb-12 tracking-tight">วัตถุประสงค์ของเรา</h2>
                <div className="grid md:grid-cols-2 gap-10">
                   {[
                     "แชร์โปรโมชันที่คุ้มค่าที่สุดจากทุกแพลตฟอร์ม",
                     "ช่วยคุณประหยัดเวลาในการเปรียบเทียบราคา",
                     "อัปเดตโปรโมชันใหม่ๆ อย่างรวดเร็ว ไม่พลาดทุกดีล",
                     "สร้างชุมชนคนรักการช้อปปิ้งที่ชาญฉลาด"
                   ].map((item, i) => (
                     <div key={i} className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0" />
                        <span className="text-lg font-bold text-slate-300 leading-snug">{item}</span>
                     </div>
                   ))}
                </div>
             </div>
          </section>

        

          {/* CTA Footer Section */}
          <section className="text-center pt-10">
             <h2 className="text-3xl font-black text-slate-900 mb-6">มีคำถามหรือข้อเสนอแนะ?</h2>
             <p className="text-slate-500 font-medium mb-10 max-w-lg mx-auto leading-relaxed">
               ทีมงานของเราพร้อมรับฟังและช่วยเหลือคุณในทุกๆ เรื่องที่เกี่ยวข้องกับการช้อปปิ้งออนไลน์
             </p>
             <a
               href="mailto:contact@mansharepro.com"
               className="inline-block bg-slate-900 rounded-full text-white px-10 py-5 font-black text-[15px] uppercase tracking-wider hover:bg-orange-500 transition-all active:scale-95"
             >
               Contact Our Team
             </a>
          </section>
        </div>
      </div>
    </div>
  );
}
