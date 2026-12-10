export const institution = {
  name: 'জেনিথ প্রাইভেট কেয়ার',
  phoneNumbers: ['01517125331', '0196311935'],
  address: ['২ নং নূর মসজিদ রোড,', 'মধ্য নন্দীপাড়া,', 'ঢাকা, বাংলাদেশ।'],
  addressText: '2 No. Nur Moshjid Road, Moddho Nandipara, Dhaka, Bangladesh.',
}

export const navigation = [
  { label: 'হোম', href: '#home' },
  { label: 'আমাদের সম্পর্কে', href: '#about' },
  { label: 'শিক্ষা কার্যক্রম', href: '#programs' },
  { label: 'আমাদের পদ্ধতি', href: '#approach' },
  { label: 'পোর্টাল', href: '#portals' },
  { label: 'যোগাযোগ', href: '#contact' },
]

export const portals = [
  {
    title: 'অ্যাডমিন পোর্টাল',
    description: 'প্রতিষ্ঠানের প্রশাসনিক কার্যক্রমের জন্য।',
    href: 'https://zenitheducationbd.com/management/select-role?org_id=3782a803-4e6a-456e-b3c7-15145b3628d0',
    icon: 'admin',
  },
  {
    title: 'শিক্ষার্থী পোর্টাল',
    description: 'শিক্ষার্থীদের পোর্টালে প্রবেশ করুন।',
    href: 'https://zenitheducationbd.com/studentportal/login?org_id=3782a803-4e6a-456e-b3c7-15145b3628d0',
    icon: 'student',
  },
  {
    title: 'শিক্ষক পোর্টাল',
    description: 'শিক্ষকদের পোর্টালে প্রবেশ করুন।',
    href: 'https://zenitheducationbd.com/teacherportal/login?org_id=fb012008-94ab-449d-95f6-6f22afb3bc68',
    icon: 'teacher',
  },
  {
    title: 'কর্মী পোর্টাল',
    description: 'প্রতিষ্ঠানের কর্মীদের পোর্টালে প্রবেশ করুন।',
    href: 'https://zenitheducationbd.com/employeeportal/login?org_id=fb012008-94ab-449d-95f6-6f22afb3bc68',
    icon: 'employee',
  },
] as const

export const programs = [
  {
    level: '01',
    title: 'প্রাথমিক ও জুনিয়র শিক্ষা',
    classes: '৪র্থ – ৮ম শ্রেণি',
    description:
      'স্কুলের গুরুত্বপূর্ণ বছরগুলোতে শিক্ষার্থীদের বিষয়ভিত্তিক ধারণা গড়ে তুলতে সহায়তা।',
    icon: 'junior',
  },
  {
    level: '02',
    title: 'এসএসসি প্রস্তুতি',
    classes: '৯ম – ১০ম শ্রেণি',
    description:
      'মাধ্যমিক পর্যায়ের পাঠ্যক্রমে শিক্ষার্থীদের শেখার সহায়তা ও প্রস্তুতি।',
    icon: 'ssc',
  },
  {
    level: '03',
    title: 'এইচএসসি প্রস্তুতি',
    classes: '১১শ – ১২শ শ্রেণি',
    description:
      'উচ্চমাধ্যমিক পর্যায়ে শিক্ষার্থীদের পড়াশোনার জন্য একাডেমিক সহায়তা।',
    icon: 'hsc',
  },
] as const

export function getWhatsAppUrl(phone: string, message?: string) {
  const internationalNumber = `880${phone.replace(/\D/g, '').replace(/^0/, '')}`
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${internationalNumber}${query}`
}

export function getGoogleMapsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(institution.addressText)}`
}
