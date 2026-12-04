'use client'

import React, { useCallback, useMemo, useState, useEffect, memo } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  Send,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  User,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Shield,
  Clock,
  ChevronRight,
  Calendar,
  Briefcase,
  Headphones,
  FileText,
  Star,
} from 'lucide-react'
import { SiInstagram, SiX, SiLinkedin, SiWhatsapp, SiGoogle } from 'react-icons/si'
import Footer from '../components/footer'
import KVKKModal from '../components/ui/kvkk-modal'
import { CustomSelect } from '../components/ui/custom-select'
import { useLoading } from '../context/LoadingContext'
import StarButton from '../components/ui/star-button'

/**
 * ✅ PERFORMANCE REVISION (iOS Safari freeze fix) — TASARIM AYNI
 * - Devasa blur bloblar kaldırıldı -> aynı görünüm için radial-gradient overlay (blur filtresi yok)
 * - Form state + typing re-render izolasyonu: Form ayrı memo component -> tüm sayfa her tuşta render olmaz
 * - Left panel kendi state'ine sahip (map load vs.) -> form yazarken soldaki kısım hiç etkilenmez
 */

type MotionInFn = (delay?: number) => any

const LeftPanel = memo(function LeftPanel({
  motionIn,
  features,
}: {
  motionIn: MotionInFn
  features: { icon: any; title: string; desc: string }[]
}) {
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  return (
    <m.div className="lg:col-span-4 space-y-4 order-2 lg:order-1" {...motionIn(0.05)}>
      {/* Contact Card */}
      <div className="surface-card p-5 sm:p-6 rounded-2xl">
        <h3 className="font-display text-ink-900 font-bold mb-4">İletişim</h3>

        <div className="space-y-3">
          <a
            href="mailto:info@arlanmedya.com"
            title="E-posta Gönder"
            className="flex items-center gap-3 p-3 rounded-xl bg-white hover:border-brand-200 hover:bg-brand-50/40 border border-ink-200 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-50 ring-1 ring-inset ring-brand-100 flex items-center justify-center">
              <Mail className="w-4 h-4 text-brand-700" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-ink-500 text-xs">E-posta</p>
              <p className="text-ink-900 text-sm font-medium truncate">info@arlanmedya.com</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-ink-400 group-hover:text-brand-600 transition-colors" />
          </a>

          <a
            href="tel:+905307464899"
            title="Bizi Arayın"
            className="flex items-center gap-3 p-3 rounded-xl bg-white hover:border-brand-200 hover:bg-brand-50/40 border border-ink-200 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-50 ring-1 ring-inset ring-brand-100 flex items-center justify-center">
              <Phone className="w-4 h-4 text-brand-700" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-ink-500 text-xs">Telefon</p>
              <p className="text-ink-900 text-sm font-medium">+90 530 746 48 99</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-ink-400 group-hover:text-brand-600 transition-colors" />
          </a>

          {/* Address + Work Hours */}
          <div className="p-3 rounded-xl bg-white border border-ink-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 ring-1 ring-inset ring-brand-100 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-brand-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-ink-500 text-xs">Konum</p>
                <p className="text-ink-900 text-sm font-medium">İstanbul, Türkiye</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Istanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-700 hover:text-brand-800 transition-colors"
              >
                Haritada aç
              </a>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-ink-50 border border-ink-200 px-3 py-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-ink-400" />
                <span className="text-ink-600 text-xs">Çalışma Saatleri</span>
              </div>
              <span className="text-ink-700 text-xs font-medium">Pzt-Cmt 10:00–19:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-2">
        {features.map((f, i) => (
          <div key={i} className="surface-card p-3 rounded-xl text-center">
            <f.icon className="w-4 h-4 text-brand-600 mx-auto mb-1.5" strokeWidth={2} />
            <p className="text-ink-900 text-xs font-semibold">{f.title}</p>
            <p className="text-ink-500 text-[11px]">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Social */}
      <div className="surface-card flex items-center justify-between p-4 rounded-xl">
        <span className="text-ink-700 text-sm font-medium">Takip edin</span>
        <div className="flex gap-2">
          {[
            { icon: SiInstagram, href: 'https://instagram.com/arlanmedya', label: 'Instagram' },
            { icon: SiX, href: 'https://twitter.com/arlanmedya', label: 'Twitter' },
            { icon: SiLinkedin, href: 'https://linkedin.com/company/arlanmedya', label: 'LinkedIn' },
            { icon: SiGoogle, href: 'https://www.google.com/search?q=Arlan+Medya', label: 'Google İşletme Profilimiz' },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              title={s.label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-ink-200 bg-white hover:border-brand-600 hover:bg-brand-600 flex items-center justify-center transition-colors group"
            >
              <s.icon className="w-3.5 h-3.5 text-ink-600 group-hover:text-white" />
            </a>
          ))}
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href="https://wa.me/905307464899"
        title="WhatsApp ile İletişim"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between p-4 rounded-xl bg-[#1FAF55] hover:bg-[#1A9849] transition-colors group"
      >
        <div className="flex items-center gap-3">
          <SiWhatsapp className="w-5 h-5 text-white" />
          <span className="text-white font-semibold text-sm">WhatsApp ile ulaşın</span>
        </div>
        <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Google Business CTA */}
      <a
        href="https://www.google.com/search?q=Arlan+Medya&rlz=1C1GCEU_trTR832TR832&oq=Arlan+Medya&aqs=chrome..69i57j69i60.1504j0j4&sourceid=chrome&ie=UTF-8#lrd=0x14caa3f4b8b8b8b8:0x1234567890abcdef,1"
        target="_blank"
        rel="noopener noreferrer"
        className="surface-card surface-card-interactive flex items-center justify-between p-4 rounded-xl group"
      >
        <div className="flex items-center gap-3">
          <SiGoogle className="w-5 h-5 text-[#4285F4]" />
          <div className="flex flex-col">
            <span className="text-ink-900 font-semibold text-sm">Google'da Değerlendir</span>
            <span className="text-ink-500 text-xs">Yorumunuz bizim için değerli</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-gold-500 fill-current" />
            ))}
          </div>
          <ChevronRight className="w-4 h-4 text-ink-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-transform ml-1" />
        </div>
      </a>

      {/* Map */}
      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between border-b border-ink-200">
          <span className="text-ink-700 text-sm font-medium">Harita</span>
          <button onClick={() => setIsMapLoaded(true)} className="text-brand-700 hover:text-brand-800 text-xs font-semibold transition-colors">
            {isMapLoaded ? 'Yüklendi' : 'Haritayı Yükle'}
          </button>
        </div>
        <div className="h-[220px]">
          {isMapLoaded ? (
            <iframe
              title="Harita"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              src="https://www.google.com/maps?q=Istanbul&output=embed"
            />
          ) : (
            <div
              className="w-full h-full bg-ink-50 flex items-center justify-center cursor-pointer hover:bg-ink-100 transition-colors"
              onClick={() => setIsMapLoaded(true)}
            >
              <div className="text-center">
                <MapPin className="w-8 h-8 text-ink-400 mx-auto mb-2" />
                <p className="text-ink-600 text-sm">Haritayı görmek için tıklayın</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </m.div>
  )
})

const ContactForm = memo(function ContactForm({
  motionIn,
  isMobile,
  reduce,
}: {
  motionIn: MotionInFn
  isMobile: boolean
  reduce: boolean
}) {
  const router = useRouter()
  const { setIsLoading } = useLoading()

  const [isKvkkOpen, setIsKvkkOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted] = useState(false) // tasarım/akış aynı kalsın; mevcut kod redirect yaptığı için burada da aynı

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    topic: '',
    service: '',
    budget: '',
    timeline: '',
    preferredContact: 'E-posta',
    message: '',
    website: '', // honeypot
  })

  const [consents, setConsents] = useState({
    kvkk: false,
    marketing: false,
  })

  const services = useMemo(
    () => [
      'Web Sitesi & Web Uygulama',
      'Mobil Uygulama (iOS/Android)',
      'E-Ticaret Platformu',
      'Kurumsal Yazılım',
      'UI/UX Tasarım',
      'SEO & Dijital Pazarlama',
      'Bakım & Destek',
      'Danışmanlık',
    ],
    []
  )

  const budgetRanges = useMemo(
    () => ['₺10.000 - ₺25.000', '₺25.000 - ₺50.000', '₺50.000 - ₺100.000', '₺100.000 - ₺250.000', '₺250.000+'],
    []
  )

  const topics = useMemo(
    () => [
      { label: 'Yeni Proje / Teklif', value: 'Yeni Proje / Teklif', icon: Briefcase },
      { label: 'Destek / Bakım', value: 'Destek / Bakım', icon: Headphones },
      { label: 'İş Ortaklığı', value: 'İş Ortaklığı', icon: Building2 },
      { label: 'Diğer', value: 'Diğer', icon: FileText },
    ],
    []
  )

  const timelines = useMemo(() => ['Acil (1-2 hafta)', 'Kısa (2-4 hafta)', 'Orta (1-2 ay)', 'Uzun (3 ay+)', 'Esnek'], [])

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target

      // ✅ iOS Safari için: input typing sırasında ekstra frame işleri yapma; direkt set et.
      // (Parent artık render olmayacağı için bu yeterli.)
      if (isMobile) {
        setFormData((prev) => ({ ...prev, [name]: value }))
        return
      }

      // Desktop/diğer: yine de yumuşak update
      requestAnimationFrame(() => {
        setFormData((prev) => ({ ...prev, [name]: value }))
      })
    },
    [isMobile]
  )

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      // Bot koruması
      if (formData.website) return

      // KVKK zorunlu
      if (!consents.kvkk) {
        setIsKvkkOpen(true)
        return
      }

      setIsSubmitting(true)

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, consents }),
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || 'Bir hata oluştu')
        }

        // Global loading'i aktif et ve teşekkürler sayfasına yönlendir
        setIsLoading(true)
        router.push('/tesekkurler')
      } catch (error) {
        console.error('Form submission error:', error)
        alert(error instanceof Error ? error.message : 'Bir hata oluştu. Lütfen tekrar deneyin.')
        setIsSubmitting(false)
      }
    },
    [consents, formData, router, setIsLoading]
  )

  return (
    <m.div className="lg:col-span-8 order-1 lg:order-2" {...motionIn(0.12)}>
      <div className="surface-card p-6 sm:p-8 lg:p-10 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-600" />

        {isSubmitted ? (
          <m.div
            className="flex flex-col items-center justify-center py-20"
            initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 ring-1 ring-inset ring-emerald-100 flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-xl font-bold text-ink-900 mb-2">Talebiniz Alındı</h3>
            <p className="text-ink-600 text-center text-sm">En kısa sürede sizinle iletişime geçeceğiz</p>
          </m.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-3 mb-7 pb-6 border-b border-ink-200">
              <div className="w-11 h-11 rounded-xl bg-brand-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-display text-xl font-extrabold text-ink-900">Proje Talebi</h2>
                <p className="text-ink-500 text-sm">Lütfen alanları doldurun</p>
              </div>
            </div>

            {/* Honeypot */}
            <input type="text" name="website" value={formData.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" />

            {/* Topic + Contact */}
            <div className="grid sm:grid-cols-2 gap-4">
              <CustomSelect
                name="topic"
                options={topics.map((t) => ({ value: t.value, label: t.label, icon: <t.icon className="w-4 h-4" /> }))}
                value={formData.topic}
                onChange={(value) => setFormData((prev) => ({ ...prev, topic: value }))}
                placeholder="Konu Seçin"
                required
                className="flex-1"
              />

              <CustomSelect
                name="preferredContact"
                options={[
                  { value: 'E-posta', label: 'İletişim Tercihi: E-posta', icon: <Mail className="w-4 h-4" /> },
                  { value: 'Telefon', label: 'İletişim Tercihi: Telefon', icon: <Phone className="w-4 h-4" /> },
                  { value: 'WhatsApp', label: 'İletişim Tercihi: WhatsApp', icon: <SiWhatsapp className="w-4 h-4" /> },
                ]}
                value={formData.preferredContact}
                onChange={(value) => setFormData((prev) => ({ ...prev, preferredContact: value }))}
                placeholder="İletişim Tercihi"
                className="flex-1"
              />
            </div>

            {/* Name + Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Adınız Soyadınız"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-ink-200 rounded-xl text-ink-900 text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
                />
                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 transition-colors group-focus-within:text-brand-600" />
              </div>

              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="E-posta Adresiniz"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-ink-200 rounded-xl text-ink-900 text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 transition-colors group-focus-within:text-brand-600" />
              </div>
            </div>

            {/* Company + Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="relative group">
                <input
                  type="text"
                  name="company"
                  placeholder="Şirket Adı (Opsiyonel)"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-ink-200 rounded-xl text-ink-900 text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
                />
                <Building2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 transition-colors group-focus-within:text-brand-600" />
              </div>

              <div className="relative group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefon Numaranız"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-ink-200 rounded-xl text-ink-900 text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all"
                />
                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 transition-colors group-focus-within:text-brand-600" />
              </div>
            </div>

            {/* Service + Budget */}
            <div className="grid sm:grid-cols-2 gap-4">
              <CustomSelect
                name="service"
                options={services.map((s) => ({ value: s, label: s }))}
                value={formData.service}
                onChange={(value) => setFormData((prev) => ({ ...prev, service: value }))}
                placeholder="Hizmet Seçin"
                required
                icon={<Briefcase className="w-4 h-4" />}
                className="flex-1"
              />

              <CustomSelect
                name="budget"
                options={budgetRanges.map((b) => ({ value: b, label: b }))}
                value={formData.budget}
                onChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
                placeholder="Bütçe Aralığı (Opsiyonel)"
                icon={<ChevronRight className="w-4 h-4 rotate-90" />}
                className="flex-1"
              />
            </div>

            {/* Timeline */}
            <CustomSelect
              name="timeline"
              options={timelines.map((t) => ({ value: t, label: t }))}
              value={formData.timeline}
              onChange={(value) => setFormData((prev) => ({ ...prev, timeline: value }))}
              placeholder="Zaman Çizelgesi (Opsiyonel)"
              icon={<Calendar className="w-4 h-4" />}
            />

            {/* Message */}
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Projenizi kısaca anlatın... Hedefiniz nedir? Zaman çizelgeniz? Örnek site/brief linki varsa ekleyin."
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-white border border-ink-200 rounded-xl text-ink-900 text-sm placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition-all resize-none"
            />

            {/* Consents */}
            <div className="space-y-3 rounded-xl bg-ink-50 border border-ink-200 p-4">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consents.kvkk}
                  onChange={(e) => setConsents((p) => ({ ...p, kvkk: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 accent-brand-600"
                  required
                />
                <span className="text-ink-600 text-xs leading-relaxed">
                  <button
                    type="button"
                    onClick={() => setIsKvkkOpen(true)}
                    className="text-ink-900 font-medium underline decoration-ink-300 underline-offset-2 hover:text-brand-700 hover:decoration-brand-300 transition-colors"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  <span className="text-ink-600">'ni okudum, kişisel verilerimin iletişim amaçlı işlenmesini kabul ediyorum.</span>{' '}
                  <span className="text-ink-400">(Zorunlu)</span>
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consents.marketing}
                  onChange={(e) => setConsents((p) => ({ ...p, marketing: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 accent-brand-600"
                />
                <span className="text-ink-600 text-xs leading-relaxed">
                  Kampanya/duyuru amaçlı bilgilendirme almak istiyorum. <span className="text-ink-400">(Opsiyonel)</span>
                </span>
              </label>
            </div>

            {/* Submit */}
            <StarButton
              variant="primary"
              className="w-full"
              type="submit"
              disabled={isSubmitting || !consents.kvkk}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Gönderiliyor...</span>
                </>
              ) : (
                <>
                  <span>Talebi Gönder</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </StarButton>

            <p className="text-center text-ink-400 text-xs">
              Göndererek gizlilik politikamızı kabul etmiş olursunuz. (Kurumsal süreçler için NDA talep edebilirsiniz.)
            </p>
          </form>
        )}
      </div>

      {/* KVKK Modal */}
      <KVKKModal
        isOpen={isKvkkOpen}
        onClose={() => setIsKvkkOpen(false)}
        onAccept={() => {
          setConsents((p) => ({ ...p, kvkk: true }))
          setIsKvkkOpen(false)
        }}
      />
    </m.div>
  )
})

export default function IletisimClient() {
  const reduce = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    const checkMobile = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < 768)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const features = useMemo(
    () => [
      { icon: Zap, title: 'Hızlı Yanıt', desc: '2 saat içinde' },
      { icon: Shield, title: 'Güvenli', desc: 'NDA opsiyonlu' },
      { icon: Clock, title: '7/24', desc: 'Destek hattı' },
    ],
    []
  )

  const motionIn = useCallback(
    (delay = 0) =>
      reduce || isMobile || !isClient
        ? { initial: undefined, animate: undefined, transition: undefined }
        : {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.55, delay },
          },
    [reduce, isMobile, isClient]
  )

  // Client hazır olmadan render etme
  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-ink-500 text-sm">Yükleniyor...</div>
      </div>
    )
  }

  return (
    <LazyMotion features={domAnimation}>
      <>
        <div className="min-h-screen pt-28 pb-12 sm:pt-36 sm:pb-20 relative overflow-hidden">
          {/* ✅ SAME LOOK, CHEAPER BACKGROUND (no blur filter) */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(600px 600px at 25% 0%, rgba(30,79,214,0.18), transparent 60%),' +
                  'radial-gradient(520px 520px at 75% 100%, rgba(183,134,31,0.14), transparent 60%)',
                opacity: 0.5,
              }}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <m.div className="text-center mb-10 sm:mb-14" {...motionIn(0)}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-ink-900 mb-4 font-display">
                <span className="block text-brand-600">
                  Birlikte Çalışalım
                </span>
              </h1>

              <div className="mx-auto mb-4 w-24 h-1 rounded-full bg-gradient-to-r from-brand-600 via-navy-600 to-gold-500 opacity-90" />

              <p className="text-ink-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                Projenizi detaylı anlatın — size özel, uygulanabilir ve ölçeklenebilir çözümler sunalım.
              </p>
            </m.div>

            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
              {/* Left (memo) */}
              <LeftPanel motionIn={motionIn} features={features} />

              {/* Right (memo + isolated state) */}
              <ContactForm motionIn={motionIn} isMobile={isMobile} reduce={!!reduce} />
            </div>
          </div>
        </div>

        {/* ✅ TEK style jsx: nested yok */}
        <style jsx>{`
          .contact-select {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239AA5B5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 0.75rem center;
            background-size: 1.25rem;
          }
        `}</style>

        <Footer />
      </>
    </LazyMotion>
  )
}
