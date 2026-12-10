import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { getGoogleMapsUrl, getWhatsAppUrl, institution } from '../data/siteData'

export function Contact() {
  return (
    <section id="contact" className="bg-white py-24 md:py-28">
      <div className="section-wrap">
        <div className="max-w-[590px]">
          <p className="eyebrow mb-5">দেখা করুন বা যোগাযোগ করুন</p>
          <h2 className="section-title">আপনার পাশে আছি, শুরু হোক আজই।</h2>
        </div>
        <div className="contact-feature-image mt-9">
          <img
            src="/773633645_4032129706918849_7352118175414682804_n.jpg"
            alt="জেনিথ প্রাইভেট কেয়ারের পরিচিতি"
            loading="lazy"
          />
        </div>
        <div className="mt-12 grid gap-10 border-t border-[#e7e9ec] pt-9 md:grid-cols-[1fr_1fr_1.3fr] md:gap-12">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.05em] text-[#9e3b46]">
              <MapPin size={15} /> ঠিকানা
            </div>
            <address className="mt-4 not-italic text-[14px] leading-[1.9] text-[#4b5563]">
              {institution.address.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </address>
            <a
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#8c2433] hover:text-[#9e3b46]"
              href={getGoogleMapsUrl()}
              target="_blank"
              rel="noreferrer"
            >
              গুগল ম্যাপে দেখুন <ArrowUpRight size={13} />
            </a>
          </div>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.05em] text-[#9e3b46]">
              <Phone size={14} /> ফোন
            </div>
            <div className="mt-4 space-y-2">
              {institution.phoneNumbers.map((phone) => (
                <a
                  className="block text-[14px] text-[#4b5563] hover:text-[#9e3b46]"
                  href={`tel:${phone}`}
                  key={phone}
                >
                  {phone}
                </a>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {institution.phoneNumbers.map((phone) => (
                <a
                  className="flex items-center gap-1 text-[11px] font-semibold text-[#8c2433] hover:text-[#9e3b46]"
                  href={getWhatsAppUrl(phone)}
                  key={`wa-${phone}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={13} /> হোয়াটসঅ্যাপ · {phone}
                </a>
              ))}
            </div>
          </div>
          <div className="min-h-[205px] overflow-hidden bg-[#f2f1ed]">
            <iframe
              title="ঢাকার মধ্য নন্দীপাড়ায় জেনিথ প্রাইভেট কেয়ারের অবস্থান"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(institution.addressText)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="h-full min-h-[205px] w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
