import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, MapPin, Pause, Play, Sparkles } from 'lucide-react'

const heroPhotos = [
  {
    src: '/595298661_1537845153985039_279402178270049398_n.jpg',
    alt: 'জেনিথ প্রাইভেট কেয়ারের শিক্ষার্থী ও শিক্ষাক্রম',
  },
  {
    src: '/546929567_1499445114491710_4138032142164308015_n.jpg',
    alt: 'জেনিথ প্রাইভেট কেয়ারে পাঠদান',
  },
  {
    src: '/480958814_1314823962953827_5043856519957030155_n.jpg',
    alt: 'জেনিথ প্রাইভেট কেয়ারের শিক্ষা পরিবেশ',
  },
  {
    src: '/480510456_1308601290242761_3413060630046709636_n.jpg',
    alt: 'জেনিথ প্রাইভেট কেয়ারের ক্লাস কার্যক্রম',
  },
  {
    src: '/72750064_111775516921235_8498513064893612032_n.jpg',
    alt: 'জেনিথ প্রাইভেট কেয়ারের শিক্ষার্থী',
  },
]

export function Hero() {
  const [activePhoto, setActivePhoto] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % heroPhotos.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [isPaused])

  const showPrevious = () => {
    setActivePhoto((current) => (current - 1 + heroPhotos.length) % heroPhotos.length)
  }

  const showNext = () => {
    setActivePhoto((current) => (current + 1) % heroPhotos.length)
  }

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
        <div
          className="hero-banner relative mt-9 overflow-hidden rounded-sm border border-white/35 bg-white p-1.5 shadow-[0_24px_70px_rgba(45,10,20,0.28)] sm:mt-11 sm:p-2"
          role="region"
          aria-label="জেনিথ প্রাইভেট কেয়ারের ছবি"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="hero-carousel aspect-[16/10] sm:aspect-[16/7]">
            {heroPhotos.map((photo, index) => (
              <img
                key={photo.src}
                alt={photo.alt}
                className={`hero-carousel-image ${index === activePhoto ? 'is-active' : ''}`}
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                src={photo.src}
              />
            ))}
            <div className="hero-carousel-shade" aria-hidden="true" />
            <div className="hero-carousel-caption" key={activePhoto}>
              <span>জেনিথ পরিবার</span>
              <strong>{String(activePhoto + 1).padStart(2, '0')} / {String(heroPhotos.length).padStart(2, '0')}</strong>
            </div>
            <button
              type="button"
              className="hero-carousel-arrow hero-carousel-arrow-left"
              aria-label="আগের ছবি"
              onClick={showPrevious}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="hero-carousel-arrow hero-carousel-arrow-right"
              aria-label="পরের ছবি"
              onClick={showNext}
            >
              <ChevronRight size={20} />
            </button>
            <div className="hero-carousel-controls">
              <div className="hero-carousel-dots" aria-label="ছবি নির্বাচন করুন">
              {heroPhotos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`hero-carousel-dot ${index === activePhoto ? 'is-active' : ''}`}
                  aria-label={`ছবি ${index + 1}`}
                  aria-current={index === activePhoto ? 'true' : undefined}
                  onClick={() => setActivePhoto(index)}
                />
              ))}
              </div>
              <button
                type="button"
                className="hero-carousel-pause"
                aria-label={isPaused ? 'ছবি অটো-চালু করুন' : 'ছবি অটো-ঘূর্ণন বিরত করুন'}
                onClick={() => setIsPaused((paused) => !paused)}
              >
                {isPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
              </button>
            </div>
            {!isPaused && <div key={activePhoto} className="hero-carousel-progress" />}
          </div>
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
