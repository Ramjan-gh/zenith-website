import { BookOpenCheck } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="section-wrap grid items-center gap-12 md:grid-cols-[0.83fr_1.17fr] md:gap-24">
        <div className="about-brand-card relative min-h-[320px] overflow-hidden bg-[#fff3f1] p-8 sm:min-h-[380px] sm:p-11">
          <img
            aria-hidden="true"
            alt=""
            className="about-brand-watermark pointer-events-none absolute -right-16 -top-14 w-[340px] opacity-[0.12]"
            src="/Zenith_Private_Care_Circle_Only.png"
          />
          <div className="absolute inset-5 border border-[#e6babb] sm:inset-7" />
          <div className="relative flex h-full min-h-[255px] flex-col justify-between sm:min-h-[296px]">
            <span className="grid size-14 place-items-center bg-[#a94754] text-white">
              <BookOpenCheck size={25} strokeWidth={1.4} />
            </span>
            <div className="max-w-[280px]">
              <p className="font-editorial text-[31px] leading-[1.5] text-[#873644]">
                প্রত্যেক শিক্ষার্থীর বেড়ে ওঠার সুযোগ প্রাপ্য।
              </p>
              <div className="mt-5 h-px w-12 bg-[#e49a9d]" />
            </div>
            <span className="self-end text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c6670]">
              জেনিথ প্রাইভেট কেয়ার
            </span>
          </div>
        </div>
        <div className="max-w-[555px]">
          <p className="eyebrow mb-5">জেনিথ সম্পর্কে</p>
          <h2 className="section-title">
            উদ্দেশ্যপূর্ণ শিক্ষা।
            <br className="hidden sm:block" /> আত্মবিশ্বাসে বেড়ে ওঠা।
          </h2>
          <p className="mt-7 text-[15px] leading-[1.9] text-[#626c79]">
            জেনিথ প্রাইভেট কেয়ার ঢাকার মধ্য নন্দীপাড়ায় অবস্থিত একটি কোচিং
            সেন্টার। এখানে ৪র্থ থেকে ১২শ শ্রেণির শিক্ষার্থীদের জন্য একাডেমিক
            সহায়তা দেওয়া হয়।
          </p>
          <p className="mt-4 text-[15px] leading-[1.9] text-[#626c79]">
            শিক্ষার্থীদের শ্রেণি অনুযায়ী আমাদের শিক্ষা কার্যক্রম সাজানো হয়েছে,
            যাতে পরিবারগুলো তাদের সন্তানের জন্য উপযুক্ত সহায়তা সম্পর্কে জানতে
            পারে।
          </p>
          <a
            href="#programs"
            className="mt-7 inline-flex items-center gap-2 text-[13px] font-bold text-[#a94754] transition-colors hover:text-[#b95f6a]"
          >
            শিক্ষা কার্যক্রম দেখুন <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
