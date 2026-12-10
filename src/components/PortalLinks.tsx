import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { portals } from '../data/siteData'

const icons: Record<(typeof portals)[number]['icon'], LucideIcon> = {
  admin: ShieldCheck,
  student: BookOpen,
  teacher: GraduationCap,
  employee: UsersRound,
}

export function PortalLinks() {
  return (
    <section id="portals" className="bg-white py-24 md:py-28">
      <div className="section-wrap">
        <div className="max-w-[620px]">
          <p className="eyebrow mb-5">প্রবেশদ্বার</p>
          <h2 className="section-title">প্রয়োজনীয় পোর্টালে প্রবেশ করুন।</h2>
          <p className="mt-5 max-w-[500px] text-[14px] leading-[1.85] text-[#687280]">
            আপনার ভূমিকা অনুযায়ী পোর্টাল নির্বাচন করে প্রবেশ করুন।
          </p>
        </div>
        <div className="portal-feature-grid mt-10">
          <div className="portal-feature-image">
            <img
              src="/480510456_1308601290242761_3413060630046709636_n.jpg"
              alt="জেনিথ প্রাইভেট কেয়ারের ক্লাস কার্যক্রম"
              loading="lazy"
            />
            <span>আমাদের শিক্ষকমণ্ডলী</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {portals.map((portal) => {
              const Icon = icons[portal.icon]
              return (
                <a
                  className="program-card flex min-h-[220px] flex-col bg-[#fcf8f8] p-6"
                  href={portal.href}
                  key={portal.title}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="grid size-12 place-items-center bg-[#f8eaea] text-[#8c2433]">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-editorial text-[21px] text-[#761f2c]">
                    {portal.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.7] text-[#687280]">
                    {portal.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-[11px] font-bold text-[#8c2433]">
                    পোর্টালে প্রবেশ <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
