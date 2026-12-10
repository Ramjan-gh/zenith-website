import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { institution, navigation } from '../data/siteData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)
        const sectionId = visibleSections[0]?.target.id
        if (sectionId) setActiveSection(sectionId)
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.2, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <nav
        aria-label="প্রধান নেভিগেশন"
        className="section-wrap flex min-h-[76px] items-center justify-between gap-6"
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${institution.name} - হোম`}
          onClick={closeMenu}
        >
          <img
            src="/Zenith_Private_Care_Logo.png"
            alt="জেনিথ প্রাইভেট কেয়ারের লোগো"
            className="size-12 object-contain"
            width="48"
            height="48"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-editorial text-[17px] font-semibold text-[#761f2c]">
              জেনিথ
            </span>
            <span className="mt-1 text-[9px] font-bold tracking-[0.04em] text-[#7b8491]">
              প্রাইভেট কেয়ার
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              className="nav-link"
              href={item.href}
              key={item.href}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a href="#admission" className="button-primary hidden min-h-11 px-4 lg:inline-flex">
          ভর্তি সংক্রান্ত তথ্য <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center text-[#761f2c] lg:hidden"
          aria-label={menuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-5 pb-5 pt-2 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[560px] flex-col">
            {navigation.map((item) => (
              <a
                className="border-b border-slate-100 py-3 text-sm font-medium text-[#8c2433]"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#admission"
              className="button-primary mt-4"
              onClick={closeMenu}
            >
              ভর্তি সংক্রান্ত তথ্য <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
