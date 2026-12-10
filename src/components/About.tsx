import { BookOpenCheck } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="section-wrap grid items-center gap-12 md:grid-cols-[0.83fr_1.17fr] md:gap-24">
        <div className="feature-frame about-feature-frame">
          <div className="feature-frame-accent" aria-hidden="true" />
          <img
            className="feature-photo"
            src="/595298661_1537845153985039_279402178270049398_n.jpg"
            alt="জেনিথ প্রাইভেট কেয়ারের শিক্ষার্থী ও শিক্ষক"
            loading="lazy"
          />
          <div className="feature-photo-caption">
            <span className="grid size-11 place-items-center bg-white text-[#a94754]">
              <BookOpenCheck size={21} strokeWidth={1.5} />
            </span>
            <p>প্রতিটি শিক্ষার্থীর স্বপ্নই আমাদের দায়িত্ব।</p>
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
