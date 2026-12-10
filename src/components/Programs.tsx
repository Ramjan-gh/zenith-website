import { ArrowUpRight, BookOpen, GraduationCap, LibraryBig } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { programs } from '../data/siteData'

const icons: Record<(typeof programs)[number]['icon'], LucideIcon> = {
  junior: BookOpen,
  ssc: LibraryBig,
  hsc: GraduationCap,
}

export function Programs() {
  return (
    <section id="programs" className="bg-[#fcf8f8] py-24 md:py-28">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-5">একাডেমিক কার্যক্রম</p>
            <h2 className="section-title max-w-[600px]">স্কুলের প্রতিটি ধাপে শেখার সঙ্গী।</h2>
          </div>
          <p className="max-w-[360px] pb-1 text-[14px] leading-[1.8] text-[#687280]">
            প্রাথমিক, মাধ্যমিক ও উচ্চমাধ্যমিক স্তরের শিক্ষার্থীদের জন্য একাডেমিক
            সহায়তা সম্পর্কে জানুন।
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {programs.map((program) => {
            const Icon = icons[program.icon]
            return (
              <article
                className="program-card flex min-h-[315px] flex-col bg-white p-7 sm:p-8"
                key={program.title}
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-[54px] place-items-center bg-[#f8eaea] text-[#9e3b46]">
                    <Icon size={25} strokeWidth={1.5} />
                  </span>
                  <span className="font-editorial text-[18px] text-[#b8bdc5]">
                    {program.level}
                  </span>
                </div>
                <p className="mt-7 text-[10px] font-bold tracking-[0.05em] text-[#9e3b46]">
                  {program.classes}
                </p>
                <h3 className="mt-2 font-editorial text-[25px] leading-tight text-[#761f2c]">
                  {program.title}
                </h3>
                <p className="mt-4 text-[13px] leading-[1.75] text-[#6b7480]">
                  {program.description}
                </p>
                <a
                  href="#admission"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-[12px] font-bold text-[#8c2433] hover:text-[#9e3b46]"
                >
                  জানতে যোগাযোগ করুন <ArrowUpRight size={14} />
                </a>
              </article>
            )
          })}
        </div>
        <div className="feature-strip mt-12">
          <img
            className="feature-strip-photo"
            src="/546929567_1499445114491710_4138032142164308015_n.jpg"
            alt="জেনিথ প্রাইভেট কেয়ারে পাঠদান"
            loading="lazy"
          />
          <div className="feature-strip-copy">
            <span>শ্রেণিভিত্তিক সহায়তা</span>
            <p>প্রয়োজন অনুযায়ী শেখা, নিয়মিত অনুশীলন এবং অগ্রগতির ধারাবাহিকতা।</p>
          </div>
        </div>
      </div>
    </section>
  )
}
