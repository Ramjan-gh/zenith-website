import { useState, type FormEvent } from 'react'
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { getWhatsAppUrl, institution } from '../data/siteData'

const classLabels: Record<number, string> = {
  4: '৪র্থ',
  5: '৫ম',
  6: '৬ষ্ঠ',
  7: '৭ম',
  8: '৮ম',
  9: '৯ম',
  10: '১০ম',
  11: '১১শ',
  12: '১২শ',
}

export function AdmissionInquiry() {
  const [selectedPhone, setSelectedPhone] = useState(institution.phoneNumbers[0])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const studentClass = String(formData.get('studentClass') ?? '')
    const message = String(formData.get('message') ?? '').trim()

    const inquiry = [
      `আসসালামু আলাইকুম, ${institution.name}-এ ভর্তি সংক্রান্ত তথ্য জানতে চাই।`,
      '',
      `নাম: ${name}`,
      `ফোন: ${phone}`,
      `শিক্ষার্থীর শ্রেণি: ${studentClass}`,
      `বার্তা: ${message}`,
    ].join('\n')

    window.open(getWhatsAppUrl(selectedPhone, inquiry), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="admission" className="bg-[#fcf8f8] py-24 md:py-28">
      <div className="section-wrap grid overflow-hidden bg-white shadow-[0_20px_70px_rgba(16,31,61,0.07)] lg:grid-cols-[0.86fr_1.14fr]">
        <div className="bg-[#8c2433] p-8 text-white sm:p-11 lg:p-12">
          <div className="admission-feature-image">
            <img
              src="/72750064_111775516921235_8498513064893612032_n.jpg"
              alt="জেনিথ প্রাইভেট কেয়ারের শিক্ষার্থীরা"
              loading="lazy"
            />
          </div>
          <p className="eyebrow mb-5 text-[#f4c2b8]">যোগাযোগ শুরু করুন</p>
          <h2 className="font-editorial text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.035em]">
            আপনার সন্তানের জন্য পরবর্তী পদক্ষেপ নিন।
          </h2>
          <p className="mt-5 max-w-[360px] text-[14px] leading-[1.85] text-white/70">
            জেনিথ প্রাইভেট কেয়ারের একাডেমিক সহায়তা সম্পর্কে জানতে যোগাযোগ করুন।
            আপনার সঙ্গে কথা বলতে আমরা আগ্রহী।
          </p>
          <div className="mt-9 border-t border-white/15 pt-6">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">ফোন করুন</p>
            <div className="space-y-3">
              {institution.phoneNumbers.map((phone) => (
                <a
                  className="flex items-center gap-3 text-[15px] font-medium text-white hover:text-[#f4c2b8]"
                  href={`tel:${phone}`}
                  key={phone}
                >
                  <Phone size={15} className="text-[#f0b2aa]" />
                  {phone}
                </a>
              ))}
            </div>
          </div>
          <a
            className="mt-8 inline-flex items-center gap-2 text-[12px] font-semibold text-[#f4c2b8] hover:text-white"
            href={getWhatsAppUrl(institution.phoneNumbers[0])}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> হোয়াটসঅ্যাপে যোগাযোগ <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="p-8 sm:p-11 lg:p-12">
          <h3 className="font-editorial text-[28px] text-[#761f2c]">বার্তা পাঠান</h3>
          <p className="mt-2 text-[12px] leading-[1.7] text-[#737d89]">
            ফর্মটি পূরণ করলে আপনার বার্তাটি হোয়াটসঅ্যাপে খুলবে। সেখান থেকে পাঠাতে পারবেন।
          </p>
          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-[11px] font-semibold text-[#344054]">
                আপনার নাম <span aria-hidden="true" className="text-[#9e3b46]">*</span>
                <input
                  autoComplete="name"
                  className="form-control mt-2"
                  name="name"
                  placeholder="আপনার নাম লিখুন"
                  required
                />
              </label>
              <label className="block text-[11px] font-semibold text-[#344054]">
                ফোন নম্বর <span aria-hidden="true" className="text-[#9e3b46]">*</span>
                <input
                  autoComplete="tel"
                  className="form-control mt-2"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  pattern="[0-9]{7,15}"
                  title="৭ থেকে ১৫ সংখ্যার সঠিক ফোন নম্বর লিখুন।"
                  placeholder="আপনার ফোন নম্বর"
                  required
                />
              </label>
            </div>
            <label className="block text-[11px] font-semibold text-[#344054]">
              শিক্ষার্থীর শ্রেণি <span aria-hidden="true" className="text-[#9e3b46]">*</span>
              <select className="form-control mt-2" name="studentClass" defaultValue="" required>
                <option value="" disabled>
                  শ্রেণি নির্বাচন করুন
                </option>
                {Array.from({ length: 9 }, (_, index) => index + 4).map((grade) => (
                  <option value={`${classLabels[grade]} শ্রেণি`} key={grade}>
                    {`${classLabels[grade]} শ্রেণি`}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-[11px] font-semibold text-[#344054]">
              কীভাবে সহায়তা করতে পারি? <span aria-hidden="true" className="text-[#9e3b46]">*</span>
              <textarea
                className="form-control mt-2 min-h-[100px] resize-y"
                name="message"
                placeholder="আপনার বার্তা লিখুন"
                required
              />
            </label>
            <label className="block text-[11px] font-semibold text-[#344054]">
              হোয়াটসঅ্যাপ নম্বর নির্বাচন করুন
              <select
                className="form-control mt-2"
                value={selectedPhone}
                onChange={(event) => setSelectedPhone(event.target.value)}
              >
                {institution.phoneNumbers.map((phone) => (
                  <option value={phone} key={phone}>
                    হোয়াটসঅ্যাপ · {phone}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="button-primary w-full">
              হোয়াটসঅ্যাপে এগিয়ে যান <ArrowUpRight size={15} />
            </button>
            <p className="text-center text-[10px] leading-relaxed text-[#858d97]">
              এই ফর্মের তথ্য কোনো সার্ভারে পাঠানো হয় না। আপনার তথ্যসহ বার্তাটি
              হোয়াটসঅ্যাপে খুলবে; সেখান থেকে যাচাই করে পাঠাতে পারবেন।
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
