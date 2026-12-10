import { ArrowDown, ArrowRight, MapPin, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section id="home" className="hero relative overflow-hidden">
      <img
        aria-hidden="true"
        alt=""
        className="hero-watermark pointer-events-none absolute -right-24 top-0 w-[min(68vw,760px)] max-w-none"
        src="/Zenith_Private_Care_Circle_Only.png"
      />
      <div aria-hidden="true" className="hero-orbit hero-orbit-one" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-two" />
      <div className="section-wrap relative z-10 py-14 md:py-16 lg:py-18">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="hero-copy max-w-[760px] text-white">
            <p className="eyebrow mb-6 text-[#ffe0d9]">একাডেমিক কোচিং · ঢাকা</p>
            <h1 className="font-editorial text-[clamp(2.6rem,5.4vw,5rem)] font-normal leading-[1.12]">
              মজবুত ভিত্তি গড়ি,
              <span className="mt-2 block text-[#ffd0c9]">উজ্জ্বল ভবিষ্যৎ গড়ি।</span>
            </h1>
            <p className="mt-6 max-w-[650px] text-[15px] leading-[1.9] text-white/80 sm:text-[16px]">
              ৪র্থ থেকে ১২শ শ্রেণির শিক্ষার্থীদের জন্য মানসম্মত একাডেমিক সহায়তা—
              আত্মবিশ্বাসের সঙ্গে শেখা ও লক্ষ্যপূরণের পথে এগিয়ে চলা।
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#admission" className="button-primary">
                ভর্তি সংক্রান্ত তথ্য <ArrowRight size={16} />
              </a>
              <a href="#programs" className="button-outline">
                কার্যক্রম দেখুন <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="hero-location flex items-center gap-2 text-[12px] text-white/80 lg:mb-1 lg:border-l lg:border-white/25 lg:py-3 lg:pl-5">
            <MapPin size={15} className="text-[#ffd0c9]" />
            মধ্য নন্দীপাড়া, ঢাকা
          </div>
        </div>
        <div className="hero-banner relative mt-9 overflow-hidden rounded-sm border border-white/35 bg-white p-1.5 shadow-[0_24px_70px_rgba(45,10,20,0.28)] sm:mt-11 sm:p-2">
          <img
            alt="জেনিথ প্রাইভেট কেয়ারের প্রচারমূলক ব্যানার"
            className="block h-auto w-full"
            decoding="async"
            fetchPriority="high"
            src="/773633645_4032129706918849_7352118175414682804_n.jpg"
          />
        </div>
        <div aria-hidden="true" className="hero-marquee mt-8 border-y border-white/20 py-3">
          <div className="hero-marquee-track">
            {[0, 1].map((copy) => (
              <span className="hero-marquee-group" key={copy}>
                {Array.from({ length: 4 }, (_, index) => (
                  <span className="hero-marquee-item" key={index}>
                    <Sparkles size={13} />
                    <span>শেখা · আত্মবিশ্বাস · অগ্রগতি</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
