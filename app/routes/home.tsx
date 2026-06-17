import type { Route } from "./+types/home";
import { Link } from "react-router";
import { getRecentPosts } from "~/blog/lib";
import type { BlogPostMeta } from "~/blog/types";
import { ArrowRight, ChevronLeft, ChevronRight, Zap, ShieldCheck, Globe, Star, Target } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';
import BlogCard from "~/components/BlogCard";

export async function loader() {
  const recentPosts = await getRecentPosts(6);
  return { recentPosts };
}

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Mansharepro - ดีลเด็ด โปรคุ้ม คัดเน้นๆ เพื่อคุณ" },
    {
      name: "description",
      content: "แมนแชร์โปร รวบรวมโปรโมชันสินค้าที่คุ้มที่สุดจาก Shopee, Lazada และทุก Platform มาไว้ที่เดียว",
    },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { recentPosts } = loaderData;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">

      {/* --- HERO SECTION: Modern Layering --- */}
      <section className=" container-dot relative pt-10 pb-10 px-6 overflow-hidden">

        <div className="max-w-7xl max-h-[600px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="relative z-10 text-center lg:text-left">


            <h1 className="text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-[1.05] tracking-tight">
              ช้อปฉลาด <br />
              <span className="text-[#FF8A00]">พลาดไม่ได้</span> <br />
              ทุกดีลเด็ด
            </h1>

            <p className="text-lg md:text-xl text-slate-500 max-w-xl mb-12 font-medium leading-relaxed mx-auto lg:mx-0">
              เราไม่ได้แค่แชร์โปร แต่เรา "คัด" เฉพาะสิ่งที่คุ้มค่าที่สุด
              เพื่อให้ทุกการจ่ายของคุณได้รับความคุ้มค่ากลับมาสูงสุด
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link
                to="/blog"
                className="bg-slate-900 text-white px-10 py-5 rounded-full font-bold text-base hover:bg-[#FF8A00] transition-all 
                 active:scale-95 flex items-center gap-2"
              >
                ดูโปรโมชั่นทั้งหมด <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block h-full">
            <div className="relative z-10 w-full h-[600px] overflow-hidden group">
              <img
                src="/phone-crop.png"
                alt="Shopping App Interface"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Floating Micro-Card */}

            </div>
          </div>
        </div>
      </section>


      <section className="md:h-16 h-14 font-medium bg-amber-500 text-center
      md:text-xl text-sm text-white flex items-center justify-center">
        รวมดีลเด็ด โปรคุ้ม คัดเน้นๆ จากทุก Platform ในราคาที่คุ้มที่สุด</section>



      {/* --- CAROUSEL: Content Focus --- */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">โปรเด็ดอัปเดตใหม่</h2>
              <p className="text-lg text-slate-500 font-medium font-desc">รวมไฮไลท์ดีลลับที่กำลังจะหมดเวลาเร็วๆ นี้</p>
            </div>

            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-3xl">
              <button onClick={scrollPrev} className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-[#FF8A00] hover:text-white transition-all shadow-sm active:scale-90">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={scrollNext} className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-[#FF8A00] hover:text-white transition-all shadow-sm active:scale-90">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {recentPosts && recentPosts.length > 0 ? (
            <div className="embla" ref={emblaRef}>
              <div className="embla__container flex gap-6">
                {recentPosts.map((post: BlogPostMeta) => (
                  <div key={post.slug} className="embla__slide flex-[0_0_88%] md:flex-[0_0_45%] lg:flex-[0_0_32%]">
                    <BlogCard post={post} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-bold">ยังไม่มีโปรโมชั่นใหม่ในขณะนี้</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* --- Section Header --- */}
          <div className="flex flex-col items-center text-center mb-20">
            <span className="inline-block bg-orange-50 text-[#FF8A00] text-[11px] font-black uppercase tracking-[0.25em] px-4 py-1.5 rounded-full mb-6">
              Our Core Values
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight font-title">
              ทำไมต้องติดตามเรา?
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl font-medium leading-relaxed font-desc">
              เราเปลี่ยนการช้อปปิ้งออนไลน์ที่แสนวุ่นวาย ให้เป็นเรื่องง่ายและคุ้มค่าที่สุดด้วยมาตรฐานการคัดสรรจากทีมงานมืออาชีพ
            </p>
            <div className="w-12 h-1.5 bg-orange-500 rounded-full mt-8" />
          </div>

          {/* --- Features Grid --- */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Smart Curated",
                desc: "เราคัดเฉพาะดีลที่ 'ลดจริง' ไม่มีการตั้งราคาสูงเพื่อทำส่วนลดหลอกลวง",
                img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop"
              },
              {
                title: "Lightning Fast",
                desc: "อัปเดตดีลรายวัน ทันทีที่ Flash Sale เริ่มต้น คุณจะรู้ก่อนใคร",
                img: "/flashsale.png"
              },
              {
                title: "Total Covered",
                desc: "ครอบคลุมทุกสินค้า ทั้ง IT, แฟชั่น, ของแต่งบ้าน จากทุก Platform ชั้นนำ",
                img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <div key={i} className="group bg-slate-50 rounded-[40px] overflow-hidden border border-transparent hover:border-slate-200 hover:bg-white transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)]">
                {/* Image Area */}
                <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                  />
                </div>

                {/* Content Area */}
                <div className="p-10">
                  <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed font-medium text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
   

      {/* --- FINAL CTA: Sleek Card --- */}
      <section className="py-40 ">
        <div className=" bg-[#FF8A00] p-12 md:p-24 text-center text-white relative shadow-[0_50px_100px_-20px_rgba(255,138,0,0.3)]">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">
              ประหยัดได้มากกว่า <br /> เริ่มต้นที่ Mansharepro
            </h2>
            <Link
              to="/blog"
              className="bg-white text-slate-900 px-12 py-3 rounded-full font-black text-lg hover:bg-slate-900 hover:text-white transition-all inline-block active:scale-95 shadow-xl"
            >
              ดูโปรโมชั่นทั้งหมดที่นี่
            </Link>
          </div>
        </div>
        </section>

        {/* --- BOTTOM BANNER: Full Card Image --- */}
        <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto h-[400px] md:h-[500px] rounded-[48px] overflow-hidden relative group shadow-2xl">
          <img 
            src="/re.png" 
            alt="Promotion Banner" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-end text-center p-12 md:p-20">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 drop-shadow-lg">
              ช้อปคุ้มกว่าใครที่ Mansharepro
            </h2>
            <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md">
              เราคัดสรรดีลที่ดีที่สุดจากทุก Platform เพื่อให้คุณได้สินค้าคุณภาพในราคาที่ถูกที่สุด
            </p>
          </div>
        </div>
        </section>

        </div>
        );
        }