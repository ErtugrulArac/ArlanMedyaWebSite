'use client'

import React, { useEffect, useState, useRef, useCallback, useId, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Testimonial Data - 20 Müşteri Yorumu
const testimonials = [
  {
    id: 1,
    name: "Mustafa Yıldırım",
    role: "Genel Müdür",
    company: "Ortadoğu Elektrik",
    rating: 5,
    text: "Ertuğrul Bey'e ve ekibine sonsuz teşekkürler! Kişisel ilgisi ve profesyonel yaklaşımı sayesinde sektörde çok daha görünür olduk. Sosyal medya yönetiminde gerçekten fark yarattılar.",
    highlight: "10x Marka Bilinirliği",
    color: "cyan"
  },
  {
    id: 2,
    name: "Elif Kaya",
    role: "Pazarlama Direktörü",
    company: "AkrTicaret",
    rating: 5,
    text: "Ertuğrul Bey her aşamada yanımızda oldu, ilgisi ve desteği için minnettarız. SEO çalışmalarıyla organik trafiğimizi 6 ayda 5 katına çıkardılar!",
    highlight: "5x Organik Trafik",
    color: "purple"
  },
  {
    id: 3,
    name: "Mehmet Demir",
    role: "Kurucu",
    company: "Mydectai",
    rating: 5,
    text: "Reklam kampanyalarında ROI'miz %450 arttı. Arlan Medya gerçek bir dijital partner, her kuruşun karşılığını aldık.",
    highlight: "%450 ROI Artışı",
    color: "emerald"
  },
  {
    id: 4,
    name: "Zeynep Arslan",
    role: "İşletme Sahibi",
    company: "Keyif Kahve",
    rating: 5,
    text: "Küçük bir işletme olarak dijital dünyada kaybolmuştuk. Arlan Medya sayesinde yerel müşterilerimize ulaşmayı başardık. Satışlarımız %200 arttı!",
    highlight: "%200 Satış Artışı",
    color: "orange"
  },
  {
    id: 5,
    name: "Hasan Çetin",
    role: "Yönetim Kurulu Başkanı",
    company: "Anadolu Makina",
    rating: 5,
    text: "B2B sektöründe dijital pazarlama zor diyorlardı. Arlan Medya'ya güvendik, yanılmadık. LinkedIn stratejileriyle ciddi iş bağlantıları kurduk.",
    highlight: "50+ B2B İş Ortağı",
    color: "cyan"
  },
  {
    id: 6,
    name: "Ayşe Yıldız",
    role: "E-Ticaret Müdürü",
    company: "Güzellik Dünyası",
    rating: 5,
    text: "Instagram ve TikTok yönetiminde harikalar yarattılar. Influencer işbirlikleriyle marka değerimiz katlandı. Genç kitleye ulaşmamızı sağladılar.",
    highlight: "500K+ Takipçi",
    color: "purple"
  },
  {
    id: 7,
    name: "Can Özkan",
    role: "CTO",
    company: "Teknoloji Vadisi",
    rating: 5,
    text: "Web sitemizin yenilenmesinde Ertuğrul Bey bizzat ilgilendi, her detayı takip etti. Sayfa yüklenme süremiz 4 saniyeden 0.8 saniyeye düştü. Teşekkürler!",
    highlight: "5x Hız Artışı",
    color: "emerald"
  },
  {
    id: 8,
    name: "Fatma Çelik",
    role: "Genel Müdür",
    company: "Sağlık Merkezi",
    rating: 5,
    text: "Sağlık sektöründe güven çok önemli. Arlan Medya içerik stratejisiyle hastalarımızın bize olan güvenini artırdı. Online randevu sayımız 3 katına çıktı.",
    highlight: "3x Online Randevu",
    color: "orange"
  },
  {
    id: 9,
    name: "Osman Kara",
    role: "Firma Sahibi",
    company: "Yıldız Otomotiv",
    rating: 5,
    text: "Showroom trafiğimiz dijital kampanyalar sayesinde %180 arttı. Ekibin çalışması ve profesyonelliği gerçekten takdire şayan.",
    highlight: "%180 Showroom Trafiği",
    color: "cyan"
  },
  {
    id: 10,
    name: "Burak Şahin",
    role: "Restoran Sahibi",
    company: "Anadolu Sofrası",
    rating: 5,
    text: "Yemeksepeti ve Getir entegrasyonlarıyla online siparişlerimiz patladı. Sosyal medya içerikleri müşterilerimizi çok etkiliyor.",
    highlight: "%350 Online Sipariş",
    color: "purple"
  },
  {
    id: 11,
    name: "Selin Koç",
    role: "Marka Yöneticisi",
    company: "Stil Moda",
    rating: 5,
    text: "Moda sektöründe rekabet çok yoğun. Arlan Medya'nın kreatif ekibi bizi rakiplerimizden ayıran içerikler üretti. E-ticaret satışlarımız %400 arttı.",
    highlight: "%400 E-Ticaret Artışı",
    color: "emerald"
  },
  {
    id: 12,
    name: "Ahmet Polat",
    role: "Kurucu Ortak",
    company: "Eğitim Portalı",
    rating: 5,
    text: "Ertuğrul Bey projeye en başından beri özel ilgi gösterdi. Online eğitim platformumuzun tanıtımında muhteşem bir iş çıkardılar, ilgisi için teşekkürler!",
    highlight: "100K+ Öğrenci",
    color: "orange"
  },
  {
    id: 13,
    name: "Serkan Yılmaz",
    role: "Firma Sahibi",
    company: "Usta Yapı Market",
    rating: 5,
    text: "Yerel SEO çalışmalarıyla 'yakınımdaki yapı market' aramalarında 1 numara olduk. Mağaza trafiğimiz ciddi oranda arttı.",
    highlight: "#1 Yerel SEO",
    color: "cyan"
  },
  {
    id: 14,
    name: "Deniz Aktaş",
    role: "Spa Müdürü",
    company: "Huzur Spa",
    rating: 5,
    text: "Instagram'da estetik bir sayfa oluşturdular. Rezervasyonlarımız %250 arttı. Görsel içerikler müşterilerimizi çok etkiliyor.",
    highlight: "%250 Rezervasyon",
    color: "purple"
  },
  {
    id: 15,
    name: "Murat Öztürk",
    role: "CEO",
    company: "Taşıma Lojistik",
    rating: 5,
    text: "Lojistik sektöründe B2B pazarlama zorlu. Arlan Medya LinkedIn ve email marketing ile ciddi kurumsal müşteriler kazandırdı.",
    highlight: "30+ Kurumsal Müşteri",
    color: "emerald"
  },
  {
    id: 16,
    name: "Gizem Acar",
    role: "Butik Sahibi",
    company: "Şık Butik",
    rating: 5,
    text: "Küçük bir butik olarak başladık, şimdi online satışlarımız mağazayı geçti. Arlan Medya'nın e-ticaret stratejisi harika çalıştı.",
    highlight: "Online > Mağaza Satışı",
    color: "orange"
  },
  {
    id: 17,
    name: "Ali Karaca",
    role: "Firma Sahibi",
    company: "Karaca Mobilya",
    rating: 5,
    text: "Ertuğrul Bey'in vizyonu ve ekibinin özverisi için teşekkürler! Pinterest ve Instagram stratejisiyle showroom ziyaretçilerimiz %300 arttı.",
    highlight: "%300 Showroom Ziyareti",
    color: "cyan"
  },
  {
    id: 18,
    name: "Hakan Demir",
    role: "Diş Hekimi",
    company: "Gülümseme Kliniği",
    rating: 5,
    text: "Sağlık sektöründe dijital pazarlama hassas bir konu. Arlan Medya etik ve etkili bir strateji oluşturdu. Hasta portföyümüz 2 katına çıktı.",
    highlight: "2x Hasta Portföyü",
    color: "purple"
  },
  {
    id: 19,
    name: "Pınar Öztürk",
    role: "Yoga Eğitmeni",
    company: "Denge Studio",
    rating: 5,
    text: "Online yoga derslerim için muhteşem bir dijital strateji oluşturdular. Ekibin çabası ve yaratıcılığı bizim için çok değerli.",
    highlight: "50K YouTube Abone",
    color: "emerald"
  },
  {
    id: 20,
    name: "İbrahim Koç",
    role: "Firma Sahibi",
    company: "Güven Elektrik",
    rating: 5,
    text: "Google Ads ve yerel SEO ile elektrikçi arayanların %60'ına ulaşıyoruz artık. Arlan Medya ekibine teşekkürler!",
    highlight: "%60 Pazar Payı",
    color: "orange"
  }
]

type Testimonial = typeof testimonials[0]

// Pencil Helpers
const pencilDraw = (delay = 0, duration = 0.8) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: {
    pathLength: { duration, delay, ease: 'easeInOut' as const },
    opacity: { duration: 0.01, delay },
  },
})

const PencilPath = ({
  d,
  delay = 0,
  tone = 'ink',
  fit = false,
  width = 1.5,
}: {
  d: string
  delay?: number
  tone?: 'ink' | 'brand' | 'gold' | 'soft'
  fit?: boolean
  width?: number
}) => {
  const toneClass = {
    ink: 'stroke-ink-800',
    brand: 'stroke-brand-600',
    gold: 'stroke-gold-600',
    soft: 'stroke-ink-500',
  }[tone]

  return (
    <g className={toneClass}>
      <motion.path d={d} strokeWidth={width} vectorEffect={fit ? 'non-scaling-stroke' : undefined} {...pencilDraw(delay)} />
      <motion.path
        d={d}
        strokeWidth={width * 0.5}
        strokeOpacity={0.35}
        transform="translate(0.8 0.6)"
        vectorEffect={fit ? 'non-scaling-stroke' : undefined}
        {...pencilDraw(delay + 0.12)}
      />
    </g>
  )
}

const PencilDefs = ({ id }: { id: string }) => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      <filter id={`${id}-pencil`} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <pattern id={`${id}-hatch`} width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <line x1="0" y1="0" x2="0" y2="3.2" stroke="#364152" strokeWidth="0.8" strokeOpacity="0.6" />
      </pattern>
    </defs>
  </svg>
)

const hairStyles = [
  'M21 26 C21 18 27 14 33 14 C39 14 44 19 43 26 C38 22 30 21 21 26 Z',
  'M20 34 C18 22 24 13 33 13 C42 13 46 22 44 34 C43 27 41 22 37 20 C31 22 25 22 22 26 C21 29 21 31 20 34 Z',
  'M21 27 C19 23 22 19 25 18 C25 14 30 13 32 15 C34 12 39 13 40 17 C44 18 45 23 43 27 C39 23 26 23 21 27 Z',
]

// Pencil Profile Portrait
const SketchProfile = ({ id, variant }: { id: string; variant: number }) => (
  <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" aria-hidden="true">
    <g className="pencil-filter" filter={`url(#${id}-pencil)`} strokeLinecap="round" strokeLinejoin="round">
      <motion.path
        d={hairStyles[variant % hairStyles.length]}
        fill={`url(#${id}-hatch)`}
        stroke="none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7 }}
      />
      <PencilPath d="M32 4 C48 4 60 16 60 32 C60 48 48 60 32 60 C16 60 4 48 4 32 C4 17 15 5 30 4" tone="soft" width={1.2} />
      <PencilPath d="M32 16 C39 16 43 21 43 28 C43 35 38 40 32 40 C26 40 21 35 21 28 C21 21 25 16 32 16 Z" delay={0.2} />
      <PencilPath d={hairStyles[variant % hairStyles.length]} delay={0.35} width={1.1} />
      <PencilPath d="M27 28 C27.5 27.5 28 27.5 28.5 28 M35.5 28 C36 27.5 36.5 27.5 37 28" delay={0.5} width={1.2} />
      <PencilPath d="M28 33 C30 35 34 35 36 33" delay={0.55} width={1.2} />
      <PencilPath d="M12 54 C14 46 22 42 27 41 C29 44 35 44 37 41 C42 42 50 46 52 54" delay={0.45} />
      <PencilPath d="M27 41 L32 47 L37 41" tone="brand" delay={0.65} width={1.2} />
    </g>
  </svg>
)

const starPath = (x: number) =>
  `M${x + 9} 1 L${x + 11.3} 6.3 L${x + 17} 6.7 L${x + 12.6} 10.4 L${x + 14} 16 L${x + 9} 13 L${x + 4} 16 L${x + 5.4} 10.4 L${x + 1} 6.7 L${x + 6.7} 6.3 Z`

const SketchStars = ({ id, rating }: { id: string; rating: number }) => (
  <svg viewBox="0 0 106 18" className="h-[18px] w-[106px]" fill="none" role="img" aria-label={`${rating} / 5`}>
    <g className="pencil-filter" filter={`url(#${id}-pencil)`} strokeLinecap="round" strokeLinejoin="round">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {i < rating && (
            <motion.path
              d={starPath(i * 22)}
              fill="#EBD19A"
              stroke="none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 + i * 0.08 }}
            />
          )}
          <PencilPath d={starPath(i * 22)} tone="gold" delay={0.4 + i * 0.08} width={1.2} />
        </g>
      ))}
    </g>
  </svg>
)

const tapeStyles = [
  'bg-gold-100/80 border-gold-200/70 -rotate-3',
  'bg-brand-100/70 border-brand-200/70 rotate-2',
  'bg-ink-100/90 border-ink-300/60 -rotate-1',
]

const tilts = ['lg:-rotate-[1.2deg]', 'lg:rotate-[0.9deg]', 'lg:-rotate-[0.5deg]']

// Note Paper Card
const NoteCard = memo(({ testimonial, slot }: { testimonial: Testimonial; slot: number }) => {
  const id = useId().replace(/:/g, '')

  return (
    <article
      className={`group relative h-full ${tilts[slot % tilts.length]} transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
    >
      <PencilDefs id={id} />

      <div
        className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 border backdrop-blur-[1px] ${tapeStyles[testimonial.id % tapeStyles.length]}`}
        aria-hidden="true"
      />

      <div className="sketch-paper relative flex h-full flex-col rounded-[4px] border border-ink-200 px-6 pb-6 pt-8 pl-11 shadow-card">
        <div className="absolute left-7 top-0 bottom-0 w-px bg-brand-200" aria-hidden="true" />

        <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]" fill="none" aria-hidden="true">
          <g className="pencil-filter" filter={`url(#${id}-pencil)`} strokeLinecap="round" strokeLinejoin="round" opacity={0.55}>
            <PencilPath fit tone="soft" width={1.1} d="M3 5 C80 2 220 4 297 3 C299 120 298 280 297 397 C200 399 90 398 4 397 C2 280 3 120 3 5 Z" />
          </g>
        </svg>

        <header className="relative flex items-center gap-3.5">
          <div className="h-16 w-16 shrink-0">
            <SketchProfile id={id} variant={testimonial.id} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-ink-900">{testimonial.name}</h3>
            <p className="text-xs leading-snug text-ink-600">
              {testimonial.role}
              <span className="block text-ink-500">{testimonial.company}</span>
            </p>
          </div>
        </header>

        <div className="relative mt-5">
          <SketchStars id={id} rating={testimonial.rating} />
        </div>

        <p className="relative mt-3 flex-1 text-[15px] leading-[1.75] text-ink-800">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        <footer className="relative mt-6 flex justify-end">
          <svg viewBox="0 0 62 22" className="h-6 w-16 shrink-0" fill="none" aria-hidden="true">
            <g className="pencil-filter" filter={`url(#${id}-pencil)`} strokeLinecap="round" strokeLinejoin="round">
              <PencilPath
                tone="ink"
                width={1.2}
                delay={1.05}
                d="M2 16 C8 4 15 2 13 12 C11 20 21 6 27 8 C33 10 29 18 37 12 C45 6 49 12 60 9"
              />
            </g>
          </svg>
        </footer>
      </div>
    </article>
  )
})
NoteCard.displayName = 'NoteCard'

const usePerView = () => {
  const [perView, setPerView] = useState(1)

  useEffect(() => {
    const lg = window.matchMedia('(min-width: 1024px)')
    const md = window.matchMedia('(min-width: 640px)')
    const update = () => setPerView(lg.matches ? 3 : md.matches ? 2 : 1)
    update()
    lg.addEventListener('change', update)
    md.addEventListener('change', update)
    return () => {
      lg.removeEventListener('change', update)
      md.removeEventListener('change', update)
    }
  }, [])

  return perView
}

// Main Testimonials Component
const MusteriYorumlari = () => {
  const perView = usePerView()
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const pageCount = Math.ceil(testimonials.length / perView)
  const current = page % pageCount

  const go = useCallback((step: number) => {
    setDirection(step)
    setPage((prev) => (prev % pageCount + step + pageCount) % pageCount)
  }, [pageCount])

  // Auto-advance
  useEffect(() => {
    if (isPaused || !isInView) return
    const interval = setInterval(() => go(1), 7000)
    return () => clearInterval(interval)
  }, [isPaused, isInView, go])

  // Pause auto-advance when section is offscreen
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const visible = Array.from({ length: perView }, (_, i) => testimonials[(current * perView + i) % testimonials.length])

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center lg:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl font-extrabold leading-[1.12] sm:text-5xl">
            <span className="text-ink-900">Müşterilerimiz</span>{' '}
            <span className="text-brand-600">Ne Diyor?</span>
          </h2>
          <p className="mt-4 text-ink-600">Birlikte çalıştığımız markaların başarı hikayeleri ve deneyimleri</p>
        </motion.div>

        {/* Notes */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${perView}-${current}`}
              className="grid gap-x-6 gap-y-10 pt-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              drag={perView === 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
            >
              {visible.map((testimonial, slot) => (
                <NoteCard key={testimonial.id} testimonial={testimonial} slot={slot} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between gap-6 sm:mt-12">
            <div className="flex flex-1 items-center gap-4">
              <span className="font-display text-sm font-bold tabular-nums text-ink-900">
                {String(current + 1).padStart(2, '0')}
                <span className="font-medium text-ink-400"> / {String(pageCount).padStart(2, '0')}</span>
              </span>
              <div className="h-px flex-1 bg-ink-200 max-w-xs">
                <motion.div
                  className="h-px bg-brand-600"
                  animate={{ width: `${((current + 1) / pageCount) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Önceki yorumlar"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition-colors hover:border-ink-300 hover:text-ink-900"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Sonraki yorumlar"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white shadow-button transition-colors hover:bg-brand-700"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Inspiring Quote Section */}
        <motion.div
          className="mx-auto mt-20 max-w-4xl text-center lg:mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-xl font-semibold leading-relaxed text-ink-800 sm:text-2xl lg:text-3xl">
            &ldquo;Dijital dönüşümünüzün
            <span className="text-brand-600"> bir partneri olarak </span>yanınızdayız..&rdquo;
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-brand-300" />
            <span className="font-semibold text-brand-600">Arlan Medya</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-brand-300" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MusteriYorumlari
