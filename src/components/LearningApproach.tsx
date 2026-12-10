import {
  ArrowUpRight,
  BookOpenText,
  Compass,
  Lightbulb,
  TrendingUp,
} from 'lucide-react'

const priorities = [
  {
    title: 'ধারণাগত বোঝাপড়া',
    description: 'বিষয়গুলো গভীরভাবে বোঝা ও একটির সঙ্গে অন্যটির সংযোগ তৈরি করা।',
    Icon: Lightbulb,
  },
  {
    title: 'নিয়মিত পড়ার অভ্যাস',
    description: 'নিয়মিত ও মনোযোগীভাবে শেখার চর্চায় উৎসাহ দেওয়া।',
    Icon: BookOpenText,
  },
  {
    title: 'শিক্ষার অগ্রগতি',
    description: 'স্কুলের প্রতিটি ধাপে শিক্ষার্থীদের এগিয়ে যেতে সহায়তা করা।',
    Icon: TrendingUp,
  },
  {
    title: 'শেখায় আত্মবিশ্বাস',
    description: 'শেখা ও বেড়ে ওঠার প্রতি ইতিবাচক মনোভাব গড়ে তোলা।',
    Icon: Compass,
  },
]

export function LearningApproach() {
  return (
    <section id="approach" className="bg-[#761f2c] py-24 text-white md:py-28">
      <div className="section-wrap">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="eyebrow mb-5 text-[#f4c2b8]">আমাদের শিক্ষাপদ্ধতি</p>
            <h2 className="font-editorial text-[clamp(2.4rem,4vw,3.55rem)] leading-[1.12] tracking-[-0.035em]">
              অর্থবহ শিক্ষার ভিত্তি।
            </h2>
          </div>
          <p className="max-w-[470px] pb-1 text-[14px] leading-[1.85] text-white/65 md:justify-self-end">
            জেনিথ প্রাইভেট কেয়ারে শিক্ষার্থীদের বোঝাপড়া, নিয়মিত চর্চা ও
            আত্মবিশ্বাস গড়ে তোলাকে আমরা শিক্ষার গুরুত্বপূর্ণ অগ্রাধিকার হিসেবে
            দেখি।
          </p>
        </div>
        <div className="learning-feature-grid mt-14">
          <div className="learning-feature-image">
            <img
              src="/480958814_1314823962953827_5043856519957030155_n.jpg"
              alt="জেনিথ প্রাইভেট কেয়ারের শিক্ষার্থী"
              loading="lazy"
            />
            <span>শেখার আনন্দেই তৈরি হয় আত্মবিশ্বাস</span>
          </div>
          <div className="grid border-t border-white/15 sm:grid-cols-2">
            {priorities.map(({ title, description, Icon }, index) => (
              <article
                className="border-b border-white/15 py-7 sm:px-6 sm:py-8"
                key={title}
              >
                <div className="flex items-center justify-between">
                  <Icon size={23} strokeWidth={1.35} className="text-[#f0b2aa]" />
                  <span className="font-editorial text-[14px] text-white/35">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-editorial text-[21px] text-white">{title}</h3>
                <p className="mt-2 max-w-[210px] text-[12px] leading-[1.8] text-white/60">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
        <a
          href="#admission"
          className="mt-9 inline-flex items-center gap-2 text-[12px] font-bold text-[#f4c2b8] hover:text-white"
        >
          শিক্ষাসহায়তা সম্পর্কে কথা বলুন <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  )
}
