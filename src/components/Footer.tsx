import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { institution, navigation } from '../data/siteData'

export function Footer() {
  return (
    <footer className="bg-[#51131e] py-12 text-white">
      <div className="section-wrap">
        <div className="grid gap-9 border-b border-white/15 pb-10 md:grid-cols-[1.1fr_0.9fr_1fr] md:gap-12">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/Zenith_Private_Care_Logo.png"
                alt="জেনিথ প্রাইভেট কেয়ারের লোগো"
                className="size-14 object-contain"
                width="56"
                height="56"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-editorial text-[17px] font-semibold">
                  জেনিথ
                </span>
                <span className="mt-1 text-[9px] font-bold tracking-[0.04em] text-white/55">
                  প্রাইভেট কেয়ার
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-[300px] text-[12px] leading-[1.8] text-white/60">
              ঢাকার মধ্য নন্দীপাড়ায় ৪র্থ থেকে ১২শ শ্রেণির শিক্ষার্থীদের জন্য
              একাডেমিক কোচিং ও শিক্ষাসহায়তা।
            </p>
          </div>
          <div>
            <h2 className="text-[10px] font-bold tracking-[0.05em] text-[#f0b2aa]">
              ঘুরে দেখুন
            </h2>
            <nav aria-label="ফুটার নেভিগেশন" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {navigation.map((item) => (
                <a
                  className="text-[12px] text-white/65 transition-colors hover:text-white"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-[10px] font-bold tracking-[0.05em] text-[#f0b2aa]">
              যোগাযোগ
            </h2>
            <p className="mt-4 flex gap-2 text-[12px] leading-[1.7] text-white/65">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#f0b2aa]" />
              {institution.address.join(' ')}
            </p>
            <div className="mt-3 space-y-2">
              {institution.phoneNumbers.map((phone) => (
                <a
                  className="flex items-center gap-2 text-[12px] text-white/65 hover:text-white"
                  href={`tel:${phone}`}
                  key={phone}
                >
                  <Phone size={13} className="text-[#f0b2aa]" /> {phone}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-5 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {institution.name}। সর্বস্বত্ব সংরক্ষিত।</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-white/60 hover:text-white"
          >
            ওপরে ফিরে যান <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </footer>
  )
}
