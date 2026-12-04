'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import ServiceCard from '../ui/service-card'
import ServiceSketch, { type SketchVariant } from '../ui/service-sketch'
import { SiGoogle, SiMeta, SiLinkedin, SiX, SiInstagram, SiYoutube, SiTiktok, SiSpotify, SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiFigma } from 'react-icons/si'
import { ArrowRight, Code, Monitor, Globe, Zap, Layers, Box, Rocket, Server, Smartphone, Lock, Wifi } from 'lucide-react'
import StarButton from '../ui/star-button'

const LogoLoop = dynamic(() => import('../ui/logo-loop'))
const TechText = dynamic(() => import('../ui/TechText'), { ssr: false })

// Premium Animated Background with Expanding Rings and Floating Icons
const PremiumBackground = React.memo(() => {
  // Floating tech icons for background
  const floatingIcons = [
    { Icon: Code, x: '12%', y: '25%', delay: 0, size: 22 },
    { Icon: Globe, x: '80%', y: '30%', delay: 1.2, size: 20 },
    { Icon: Zap, x: '20%', y: '70%', delay: 2.4, size: 18 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 50% -30%, rgba(30, 79, 214, 0.10), transparent 50%),
            radial-gradient(ellipse 80% 60% at 100% 0%, rgba(44, 64, 99, 0.06), transparent 50%),
            radial-gradient(ellipse 70% 50% at 0% 100%, rgba(30, 79, 214, 0.05), transparent 50%),
            radial-gradient(ellipse 50% 30% at 20% 60%, rgba(209, 158, 64, 0.05), transparent 50%)
          `
        }}
      />

      {/* ========== EXPANDING CIRCULAR RINGS - Reduced to 2 ========== */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
        <div
          className="absolute rounded-full animate-spin-slow"
          style={{ width: '560px', height: '560px', border: '1px dashed rgba(30, 79, 214, 0.14)' }}
        />
        <div
          className="absolute rounded-full animate-spin-reverse"
          style={{ width: '820px', height: '820px', border: '1px solid rgba(14, 23, 38, 0.06)' }}
        />
      </div>

      {/* ========== ANIMATED GRID PATTERN ========== */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14, 23, 38, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 23, 38, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 80%)',
        }}
      />

      {/* ========== FLOATING TECH ICONS - CSS Animation ========== */}
      {floatingIcons.map((item, i) => (
        <div
          key={i}
          className="absolute text-ink-300 animate-float"
          style={{ left: item.x, top: item.y, animationDelay: `${item.delay}s` }}
        >
          <item.Icon size={item.size} />
        </div>
      ))}

      {/* ========== CORNER DECORATIONS - Minimal ========== */}
      <div className="absolute top-0 left-0 w-40 h-40">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-brand-300 to-transparent" />
        <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-brand-300 to-transparent" />
      </div>
      <div className="absolute bottom-0 right-0 w-40 h-40">
        <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-gold-300 to-transparent" />
        <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-gold-300 to-transparent" />
      </div>
    </div>
  )
})
PremiumBackground.displayName = 'PremiumBackground'

// 3D Floating Icons Background - Optimized with CSS animations
const Floating3DIconsBackground = React.memo(() => {
  const icons3D = [
    { Icon: Layers, x: '8%', y: '25%', size: 32, color: 'rgba(30, 79, 214, 0.22)' },
    { Icon: Box, x: '5%', y: '55%', size: 36, color: 'rgba(44, 64, 99, 0.18)' },
    { Icon: Rocket, x: '88%', y: '20%', size: 38, color: 'rgba(183, 134, 31, 0.28)' },
    { Icon: Server, x: '85%', y: '60%', size: 30, color: 'rgba(44, 64, 99, 0.18)' },
    { Icon: Monitor, x: '25%', y: '12%', size: 28, color: 'rgba(30, 79, 214, 0.16)' },
    { Icon: Smartphone, x: '75%', y: '8%', size: 26, color: 'rgba(44, 64, 99, 0.16)' },
    { Icon: Lock, x: '20%', y: '88%', size: 24, color: 'rgba(30, 79, 214, 0.16)' },
    { Icon: Wifi, x: '80%', y: '90%', size: 28, color: 'rgba(183, 134, 31, 0.22)' },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none max-md:hidden">
      {icons3D.map((item, i) => (
        <div
          key={`icon3d-${i}`}
          className="absolute animate-float"
          style={{ left: item.x, top: item.y, color: item.color, animationDelay: `${i * 1.2}s` }}
        >
          <item.Icon size={item.size} strokeWidth={1} />
        </div>
      ))}
    </div>
  )
})
Floating3DIconsBackground.displayName = 'Floating3DIconsBackground'

const services = [
  {
    title: 'Web Geliştirme',
    sketch: 'web' as SketchVariant,
    description: 'Next.js ve React ile modern web siteleri. Hızlı, güvenli ve SEO-optimizeli siteler geliştiriyoruz.',
    href: '/hizmetlerimiz#hizmet-web',
    gradient: 'from-brand-600 via-brand-400 to-brand-300',
    iconPath: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    title: 'Medya Yönetimi',
    sketch: 'media' as SketchVariant,
    description: 'Sosyal medya yönetimi, içerik stratejisi ve analiz raporlaması. Markanızı dijitalde güçlendiriyoruz.',
    href: '/hizmetlerimiz#hizmet-media',
    gradient: 'from-navy-700 via-navy-500 to-brand-400',
    iconPath: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z',
  },
  {
    title: 'E-Ticaret',
    sketch: 'ecommerce' as SketchVariant,
    description: 'Shopify, WooCommerce veya özel altyapı. Ödeme sistemleri, kargo entegrasyonu ve stok yönetimi ile satışlarınızı katlayın.',
    href: '/hizmetlerimiz#hizmet-ecommerce',
    gradient: 'from-brand-700 via-brand-500 to-navy-400',
    iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  },
  {
    title: 'SEO',
    sketch: 'seo' as SketchVariant,
    description: "Teknik SEO, içerik stratejisi ve backlink çalışmaları. Organik trafiğinizi 3x artırın ve Google'da zirveye çıkın.",
    href: '/hizmetlerimiz#hizmet-seo',
    gradient: 'from-gold-600 via-gold-400 to-gold-300',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  },
  {
    title: 'Dijital Pazarlama',
    sketch: 'marketing' as SketchVariant,
    description: 'Google Ads, Meta, LinkedIn. Dönüşüm odaklı stratejiler ve A/B testleri ile maksimum verim elde edin.',
    href: '/hizmetlerimiz#hizmet-marketing',
    gradient: 'from-navy-600 via-brand-500 to-gold-400',
    iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  },
  {
    title: 'Özel Yazılım',
    sketch: 'software' as SketchVariant,
    description: 'CRM, ERP, otomasyon sistemleri. İş akışlarınızı dijitalleştirin, verimliliği %40 artırın.',
    href: '/hizmetlerimiz#hizmet-software',
    gradient: 'from-brand-800 via-navy-500 to-brand-400',
    iconPath: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  },
]

const logoClass = 'text-ink-400 hover:text-ink-900 transition-colors'

const logos = [
  { node: <SiGoogle className={logoClass} />, title: 'Google' },
  { node: <SiMeta className={logoClass} />, title: 'Meta' },
  { node: <SiLinkedin className={logoClass} />, title: 'LinkedIn' },
  { node: <SiX className={logoClass} />, title: 'X' },
  { node: <SiInstagram className={logoClass} />, title: 'Instagram' },
  { node: <SiYoutube className={logoClass} />, title: 'YouTube' },
  { node: <SiTiktok className={logoClass} />, title: 'TikTok' },
  { node: <SiSpotify className={logoClass} />, title: 'Spotify' },
  { node: <SiReact className={logoClass} />, title: 'React' },
  { node: <SiNextdotjs className={logoClass} />, title: 'Next.js' },
  { node: <SiNodedotjs className={logoClass} />, title: 'Node.js' },
  { node: <SiTypescript className={logoClass} />, title: 'TypeScript' },
  { node: <SiTailwindcss className={logoClass} />, title: 'Tailwind CSS' },
  { node: <SiMongodb className={logoClass} />, title: 'MongoDB' },
  { node: <SiPostgresql className={logoClass} />, title: 'PostgreSQL' },
  { node: <SiFigma className={logoClass} />, title: 'Figma' },
]

const MainHero = () => {
  const router = useRouter()

  return (
    <section className="relative overflow-hidden">
      {/* Premium Animated Background with Rings and Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <PremiumBackground />
      </div>

      {/* 3D Floating Icons Background - Yazıların Arkasında */}
      <div className="absolute inset-0 pointer-events-none z-1">
        <Floating3DIconsBackground />
      </div>

      <div className="relative z-10 flex min-h-screen items-center pt-32 pb-24 sm:pt-36 lg:pt-40 xl:pt-44">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              className="mb-3 flex flex-col items-center sm:mb-4"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="relative h-[92px] w-full font-display text-ink-900 sm:h-[120px] lg:h-[136px]">
                <TechText
                  text="Arlan Medya"
                  fontWeight={600}
                  fontSize={150}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  fontFamily=""
                  letterSpacing={-0.05}
                  accentColor="currentColor"
                  reach={200}
                  softness={0.7}
                  lineStyle="dashed"
                  strokeWidth={1.5}
                  speed={1}
                  bounce={0.4}
                  selection
                  labels
                  color="currentColor"
                  align="center"
                  draggable
                  sweep
                />
              </div>
            </motion.div>

            <motion.h1
              className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink-900 sm:text-5xl lg:text-[3.5rem]"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Dijitalde öne çıkan markalar şanslı değil,{' '}
              <span className="text-brand-600 sm:whitespace-nowrap">doğru yönlendirilmiştir.</span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg lg:text-xl"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Arlan Medya, işletmeniz için özel yazılım geliştirme ve entegre dijital yönetim hizmetleri sunar. SEO uyumlu, yüksek performanslı çözümlerle online varlığınızı güçlendirin.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <StarButton
                variant="primary"
                radius={28}
                className="w-full sm:w-auto"
                onClick={() => router.push('/iletisim')}
              >
                Hemen Başlayın
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
              </StarButton>
              <StarButton
                variant="secondary"
                radius={28}
                className="w-full sm:w-auto"
                onClick={() => router.push('/hizmetlerimiz')}
              >
                Hizmetleri İnceleyin
              </StarButton>
            </motion.div>
          </div>

          <motion.div
            className="mt-14 border-t border-ink-200 pt-10 lg:mt-20 lg:pt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="mb-6 text-center text-sm text-ink-500">
              Güvenilir markalarla çalışıyoruz
            </p>
            <div className="relative h-14 overflow-hidden">
              <LogoLoop
                logos={logos}
                speed={60}
                direction="left"
                logoHeight={34}
                gap={64}
                hoverSpeed={0}
                fadeOut
                fadeOutColor="#F8F9FB"
                ariaLabel="Partner logoları"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 max-lg:hidden"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-ink-300 pt-2">
          <motion.div
            className="h-3 w-1.5 rounded-full bg-brand-600"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      <div className="relative z-10 section-band py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 text-center sm:mb-12">
            <h2 className="mb-3 font-display text-3xl font-extrabold text-ink-900 sm:mb-4 sm:text-4xl lg:text-5xl">
              Yazılım & <span className="text-brand-600">Dijital Çözümler</span>
            </h2>
            <p className="mx-auto max-w-xl text-base text-ink-600 sm:text-lg">
              Arlan Medya ile özel yazılım geliştirme, dijital yönetim ve SEO optimizasyonu
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {services.map(({ iconPath, sketch, ...service }, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                delay={index * 0.1}
                icon={
                  <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={iconPath} />
                  </svg>
                }
                sketch={<ServiceSketch variant={sketch} />}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MainHero
