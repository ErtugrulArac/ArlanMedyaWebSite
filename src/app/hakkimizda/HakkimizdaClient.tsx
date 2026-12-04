'use client'

import React, { useEffect, useRef, useState } from 'react'
import { 
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  MessageCircle,
  Server,
  Smartphone,
  Terminal,
  Target,
  Eye,
  Rocket,
  Users,
  Zap,
  CheckCircle2,
  Phone
} from 'lucide-react'
import Footer from '../components/footer'
import StarButton from '../components/ui/star-button'

// ============================================
// GLOBAL BACKGROUND - Ana sayfa ile aynı premium tasarım
// ============================================
const GlobalBackground = React.memo(() => {
  // Floating tech icons for background
  const floatingIcons = [
    { Icon: Code2, x: '10%', y: '20%', delay: 0, size: 24 },
    { Icon: Globe, x: '85%', y: '15%', delay: 1, size: 20 },
    { Icon: Server, x: '75%', y: '70%', delay: 2, size: 22 },
    { Icon: Zap, x: '15%', y: '75%', delay: 0.5, size: 18 },
    { Icon: Layers, x: '90%', y: '45%', delay: 1.5, size: 20 },
    { Icon: Cpu, x: '5%', y: '50%', delay: 2.5, size: 22 },
    { Icon: Terminal, x: '70%', y: '85%', delay: 3, size: 18 },
    { Icon: Rocket, x: '25%', y: '90%', delay: 0.8, size: 20 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* ========== ULTRA PREMIUM BASE GRADIENT ========== */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 50% -30%, rgba(30, 79, 214, 0.2), transparent 50%),
            radial-gradient(ellipse 80% 60% at 100% 0%, rgba(44, 64, 99, 0.15), transparent 50%),
            radial-gradient(ellipse 70% 50% at 0% 100%, rgba(30, 79, 214, 0.12), transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 80%, rgba(5, 150, 105, 0.08), transparent 50%),
            radial-gradient(ellipse 50% 30% at 20% 60%, rgba(251, 191, 36, 0.06), transparent 50%)
          `
        }}
      />

      {/* ========== AURORA EFFECT - CSS Animation ========== */}
      <div
        className="absolute inset-0 opacity-15 md:opacity-30 animate-aurora"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(30, 79, 214, 0.1) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
      />
      <div
        className="hidden md:block absolute inset-0 opacity-25 animate-aurora-reverse"
        style={{
          background: 'linear-gradient(-45deg, transparent 30%, rgba(44, 64, 99, 0.1) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* ========== GLOWING ORBS - Static with CSS pulse ========== */}
      <div
        className="absolute -top-1/4 -left-1/4 w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] rounded-full animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(30, 79, 214, 0.12) 0%, rgba(30, 79, 214, 0.04) 40%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />
      {/* Second and third orbs hidden on mobile */}
      <div
        className="hidden sm:block absolute -bottom-1/4 -right-1/4 w-[900px] h-[900px] rounded-full animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(44, 64, 99, 0.10) 0%, rgba(44, 64, 99, 0.03) 40%, transparent 70%)',
          filter: 'blur(80px)',
          animationDelay: '2s',
        }}
      />
      <div
        className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(5, 150, 105, 0.06) 0%, transparent 60%)',
          filter: 'blur(50px)',
          animationDelay: '4s',
        }}
      />
      
      {/* ========== EXPANDING CIRCULAR RINGS - Optimized ========== */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${i % 2 === 0 ? 'animate-spin-slow' : 'animate-spin-reverse'}`}
            style={{
              width: `${(i + 1) * 200}px`,
              height: `${(i + 1) * 200}px`,
              border: `1px solid ${i % 3 === 0 ? 'rgba(30, 79, 214, 0.08)' : i % 3 === 1 ? 'rgba(44, 64, 99, 0.06)' : 'rgba(5, 150, 105, 0.05)'}`,
              opacity: 0.3,
            }}
          />
        ))}
        {/* Additional rings for desktop only */}
        {[2, 3, 4].map((i) => (
          <div
            key={`desktop-${i}`}
            className={`hidden md:block absolute rounded-full ${i % 2 === 0 ? 'animate-spin-slow' : 'animate-spin-reverse'}`}
            style={{
              width: `${(i + 1) * 200}px`,
              height: `${(i + 1) * 200}px`,
              border: `1px solid ${i % 3 === 0 ? 'rgba(30, 79, 214, 0.08)' : i % 3 === 1 ? 'rgba(44, 64, 99, 0.06)' : 'rgba(5, 150, 105, 0.05)'}`,
              opacity: 0.3,
            }}
          />
        ))}
        
        {/* Central Glow - Static */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, rgba(30, 79, 214, 0.15) 0%, rgba(44, 64, 99, 0.08) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* ========== ANIMATED GRID PATTERN ========== */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(30, 79, 214, 0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30, 79, 214, 0.8) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Secondary Grid - Static */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(44, 64, 99, 0.4) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(44, 64, 99, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px',
        }}
      />

      {/* ========== LIGHT BEAMS - CSS Animation ========== */}
      <div
        className="absolute top-0 left-1/4 w-px h-full light-beam"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(30, 79, 214, 0.12), transparent)',
        }}
      />
      <div
        className="hidden md:block absolute top-0 right-1/3 w-px h-full light-beam"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(44, 64, 99, 0.10), transparent)',
          animationDelay: '3s',
        }}
      />

      {/* Horizontal Light Beam */}
      <div
        className="hidden lg:block absolute left-0 top-1/4 h-px w-full light-beam-horizontal"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(30, 79, 214, 0.10), transparent)',
        }}
      />

      {/* ========== FLOATING TECH ICONS - CSS Animation ========== */}
      {floatingIcons.map((item, i) => (
        <div
          key={i}
          className={`absolute text-ink-300 animate-float ${i >= 3 ? 'hidden md:block' : ''}`}
          style={{ 
            left: item.x, 
            top: item.y,
            animationDelay: `${item.delay}s`,
          }}
        >
          <item.Icon size={item.size} />
        </div>
      ))}
      
      {/* ========== FLOATING PARTICLES - Optimized ========== */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`star-${i}`}
          className={`absolute rounded-full animate-pulse-slow ${i >= 3 ? 'hidden sm:block' : ''}`}
          style={{
            left: `${8 + i * 8}%`,
            top: `${10 + (i % 4) * 22}%`,
            width: `${3 + (i % 3)}px`,
            height: `${3 + (i % 3)}px`,
            background: i % 4 === 0 
              ? 'rgba(30, 79, 214, 0.6)' 
              : i % 4 === 1 
                ? 'rgba(44, 64, 99, 0.5)' 
                : i % 4 === 2
                  ? 'rgba(5, 150, 105, 0.4)'
                  : 'rgba(14, 23, 38, 0.15)',
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      {/* ========== SHOOTING STAR - Single CSS ========== */}
      <div className="shooting-star absolute w-1 h-1 bg-white rounded-full hidden md:block" />

      {/* ========== CORNER DECORATIONS ========== */}
      {/* Top Left */}
      <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-brand-200 to-transparent" />
        <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-brand-200 to-transparent" />
        <div
          className="absolute top-4 left-4 w-2 h-2 rounded-full bg-brand-600 animate-pulse-slow"
        />
      </div>
      
      {/* Top Right */}
      <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64">
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-navy-200 to-transparent" />
        <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-navy-200 to-transparent" />
        <div
          className="absolute top-4 right-4 w-2 h-2 rounded-full bg-navy-600 animate-pulse-slow"
          style={{ animationDelay: '0.5s' }}
        />
      </div>
      
      {/* Bottom Left */}
      <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-emerald-200 to-transparent" />
        <div className="absolute bottom-0 left-0 h-full w-px bg-gradient-to-t from-emerald-200 to-transparent" />
      </div>
      
      {/* Bottom Right */}
      <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64">
        <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-gold-200 to-transparent" />
        <div className="absolute bottom-0 right-0 h-full w-px bg-gradient-to-t from-gold-200 to-transparent" />
      </div>

      {/* ========== FLOATING PLUS SIGNS - CSS Animation ========== */}
      <div
        className="hidden md:block absolute text-brand-300 text-4xl sm:text-5xl font-thin animate-spin-slow"
        style={{ top: '15%', left: '20%' }}
      >
        +
      </div>
      <div
        className="hidden lg:block absolute text-navy-300 text-3xl sm:text-4xl font-thin animate-spin-reverse"
        style={{ top: '60%', right: '15%' }}
      >
        +
      </div>
      <div
        className="hidden md:block absolute text-emerald-300 text-2xl sm:text-3xl font-thin animate-spin-slow"
        style={{ bottom: '25%', left: '10%' }}
      >
        +
      </div>

      {/* ========== DOT PATTERNS - Static ========== */}
      <div className="absolute top-20 right-20 hidden sm:grid grid-cols-4 gap-2 opacity-15">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-brand-600" />
        ))}
      </div>
      
      <div className="absolute bottom-32 left-16 hidden sm:grid grid-cols-3 gap-2 opacity-10">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-navy-600" />
        ))}
      </div>
    </div>
  )
})

// ============================================
// HERO SECTION
// ============================================
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Main Heading */}
          <h1 className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-ink-900 mb-8 leading-[1.1] tracking-tight font-display">
            Kod yazıyoruz,
            <br />
            <span className="text-brand-600">markaları büyütüyoruz.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-center text-lg sm:text-xl text-ink-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Arlan Medya, markaların dijital dünyada güçlü ve sürdürülebilir bir konum elde etmesini sağlayan profesyonel bir dijital pazarlama ajansıdır. Kurumsal web sitesi tasarımı, SEO çalışmaları ve dijital yönetim hizmetleriyle işletmelerin çevrimiçi görünürlüğünü artırır; stratejik, ölçülebilir ve performans odaklı çözümler geliştirir.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border border-ink-300 flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-600 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

// ============================================
// MISSION & VISION SECTION
// ============================================
const MissionVisionSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-brand-600" />
            <span className="text-brand-600 text-sm font-medium uppercase tracking-wider">Yönümüz</span>
            <div className="w-12 h-px bg-brand-600" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-ink-900 font-display">
            Misyon & Vizyon
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative h-full bg-gradient-to-br from-brand-50 via-transparent to-transparent rounded-3xl p-8 border border-brand-200 backdrop-blur-sm overflow-hidden group hover:border-brand-300 transition-colors">
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-50 rounded-full blur-[60px] group-hover:bg-brand-100 transition-colors" />
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-300 flex items-center justify-center">
                  <Target className="w-8 h-8 text-brand-600" />
                </div>
              </div>

              <h3 className="relative text-3xl sm:text-4xl font-bold text-ink-900 mb-4 font-display">
                Misyonumuz
              </h3>

              <p className="relative text-ink-600 text-lg leading-relaxed mb-6">
                İşletmelerin dijital dünyada güçlü bir varlık göstermelerini sağlamak. 
                Teknolojiyi herkes için erişilebilir kılmak ve gerçek değer üreten 
                çözümler sunmak.
              </p>

              <ul className="relative space-y-3">
                {[
                  "Kaliteden ödün vermeden çözüm üretmek",
                  "Şeffaf ve dürüst iletişim kurmak",
                  "Sürdürülebilir ilişkiler inşa etmek"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-ink-600">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vision Card */}
          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative h-full bg-gradient-to-br from-brand-50 via-transparent to-transparent rounded-3xl p-8 border border-brand-200 backdrop-blur-sm overflow-hidden group hover:border-brand-300 transition-colors">
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-50 rounded-full blur-[60px] group-hover:bg-brand-100 transition-colors" />
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-300 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-brand-600" />
                </div>
              </div>

              <h3 className="relative text-3xl sm:text-4xl font-bold text-ink-900 mb-4 font-display">
                Vizyonumuz
              </h3>

              <p className="relative text-ink-600 text-lg leading-relaxed mb-6">
                Türkiye'nin en güvenilir dijital ajansı olmak. Global standartlarda 
                hizmet sunarak, müşterilerimizin dijital dönüşüm yolculuğunda 
                vazgeçilmez partneri olmak.
              </p>

              <ul className="relative space-y-3">
                {[
                  "Sektörde referans noktası olmak",
                  "Yenilikçi teknolojilere öncülük etmek",
                  "Global pazarlarda rekabet etmek"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-ink-600">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// ABOUT TEXT SECTION
// ============================================
const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Section Label */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-px bg-brand-600" />
            <span className="text-brand-600 text-sm font-medium uppercase tracking-wider">Hakkımızda</span>
          </div>

          {/* Main Text */}
          <div className="space-y-8 text-lg sm:text-xl text-ink-700 leading-relaxed">
            <p>
              <span className="text-ink-900 font-medium">Arlan Medya</span>, 2021 yılında 
              <span className="text-ink-900"> Ertuğrul Araç</span> tarafından kuruldu. 
              Amacımız basit: işletmelerin dijital dünyada güçlü bir şekilde var olmasını sağlamak.
            </p>

            <p>
              "Müşteri odaklıyız", "kalite bizim önceliğimiz" gibi herkesin söylediği 
              şeyleri tekrarlamayacağız. Bunun yerine ne yaptığımızı söyleyelim:
            </p>

            <ul className="space-y-4 pl-4">
              <li className="flex items-start gap-3">
                <span className="text-brand-600 mt-1.5">→</span>
                <span>Web siteleri ve uygulamalar geliştiriyoruz. Gerçekten çalışan, hızlı açılan, kullanıcıların sevdiği türden.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-600 mt-1.5">→</span>
                <span>Sosyal medya yönetimi yapıyoruz. Beğeni kasmak için değil, marka bilinirliği oluşturmak için.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-600 mt-1.5">→</span>
                <span>Dijital pazarlama stratejileri oluşturuyoruz. Bütçenizi boşa harcamadan, ölçülebilir sonuçlar alarak.</span>
              </li>
            </ul>

            <p>
              5 yılda onlarca proje tamamladık. Her biri farklı, her biri 
              müşterisinin ihtiyacına göre tasarlandı. Çünkü kopyala-yapıştır iş yapmıyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// FOUNDER SECTION
// ============================================
const FounderSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Left - Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-brand-600" />
              <span className="text-brand-600 text-sm font-medium uppercase tracking-wider">Kurucu</span>
            </div>

            <h2 className="text-5xl sm:text-6xl font-bold text-ink-900 mb-6 font-display">
              Ertuğrul Araç
            </h2>

            <p className="text-ink-600 text-lg leading-relaxed mb-8">
              Yazılım geliştirme ve dijital pazarlama alanında 5+ yıllık deneyim. 
              İşlerin doğru yapılması gerektiğine inanan, detaylara takılan biri. 
              Ekibiyle birlikte her projeye aynı özenle yaklaşıyor.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Full-Stack Development", "Dijital Strateji", "Proje Yönetimi"].map((skill, i) => (
                <span 
                  key={i}
                  className="px-4 py-2 rounded-lg bg-ink-50 border border-ink-200 text-ink-600 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Background shape */}
              <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-brand-50 to-transparent border border-brand-200" />
              
              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-brand-50 border border-brand-300 flex items-center justify-center">
                    <Terminal className="w-10 h-10 text-brand-600" />
                  </div>
                  <div className="text-ink-900 font-medium">CEO & Founder</div>
                  <div className="text-ink-500 text-sm">Arlan Medya</div>
                  <div className="text-ink-900 font-semibold text-lg mt-2">Ertuğrul Araç</div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-8 right-8 w-3 h-3 rounded-full bg-brand-300" />
              <div className="absolute bottom-12 left-8 w-2 h-2 rounded-full bg-brand-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// TECH STACK SECTION
// ============================================
const TechSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const technologies = [
    { icon: Code2, name: "React & Next.js", desc: "Modern web uygulamaları" },
    { icon: Server, name: "Node.js", desc: "Backend sistemleri" },
    { icon: Layers, name: "TypeScript", desc: "Tip güvenli kod yapısı" },
    { icon: Globe, name: "SEO & Analytics", desc: "Arama motoru optimizasyonu" },
    { icon: Cpu, name: "AI Entegrasyonu", desc: "Yapay zeka çözümleri" },
    { icon: Zap, name: "Performans", desc: "Hız odaklı optimizasyon" }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-brand-600" />
            <span className="text-brand-600 text-sm font-medium uppercase tracking-wider">Teknolojiler</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-ink-900 mb-4 font-display">
            Kullandığımız araçlar
          </h2>
          <p className="text-ink-600 text-lg max-w-2xl">
            En güncel teknolojileri kullanarak projelerinizi hayata geçiriyoruz.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, i) => (
            <div
              key={i}
              className={`group p-6 rounded-2xl bg-white border border-ink-200 hover:border-brand-300 hover:bg-brand-50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                <tech.icon className="w-6 h-6 text-brand-600" />
              </div>
              <h3 className="font-display text-ink-900 font-semibold mb-1">{tech.name}</h3>
              <p className="text-ink-500 text-sm">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// CTA SECTION
// ============================================
const CTASection = () => {
  return (
    <section className="relative py-8 sm:py-12 lg:py-16 overflow-hidden">
      {/* Premium Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-white via-white to-white opacity-90" />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-linear-to-br from-emerald-100 to-brand-50 rounded-full blur-[80px] opacity-60 animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-56 h-56 bg-linear-to-br from-navy-50 to-navy-50 rounded-full blur-[60px] opacity-50 animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-linear-to-r from-brand-50 via-transparent to-brand-50 rounded-full blur-[100px] opacity-30" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(14, 23, 38, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14, 23, 38, 0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl">
          {/* Card Background with Premium Glass Effect */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-linear-to-br from-white via-white to-white" />
            <div className="absolute inset-0 bg-linear-to-tr from-emerald-50 via-transparent to-brand-50" />
            <div className="absolute inset-0 backdrop-blur-xl border border-ink-200" style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(246,247,249,0.85) 100%)'
            }} />
          </div>
          
          {/* Inner Glow Effects */}
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-emerald-300 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-200 to-transparent" />
          <div className="absolute top-0 left-0 w-px h-full bg-linear-to-b from-transparent via-emerald-200 to-transparent" />
          <div className="absolute top-0 right-0 w-px h-full bg-linear-to-b from-transparent via-brand-200 to-transparent" />
          
          {/* Floating Orbs */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-linear-to-br from-emerald-100 to-brand-100 blur-xl animate-float" />
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-linear-to-tl from-navy-100 to-navy-50 blur-xl animate-float-reverse" />
          <div className="absolute top-1/3 right-1/4 w-8 h-8 rounded-full bg-linear-to-r from-brand-50 to-brand-50 blur-lg animate-pulse-glow" />
          
          {/* Content */}
          <div className="relative z-10 text-center px-4 sm:px-8 md:px-12 py-6 sm:py-10 md:py-12 lg:py-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-4 sm:mb-6" style={{
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(59, 130, 246, 0.1))',
              border: '1px solid rgba(34, 197, 94, 0.2)'
            }}>
              <div className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600"></span>
              </div>
              <span className="text-emerald-600 text-xs font-medium">24/7 Destek • Ücretsiz Danışmanlık</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-ink-900 mb-3 sm:mb-4 leading-[1.1]">
              Projenizi Birlikte
              <br />
              <span className="relative inline-block">
                <span className="text-brand-600">
                  Gerçekleştirelim
                </span>
                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-linear-to-r from-emerald-300 via-brand-300 to-navy-300 rounded-full" />
              </span>
            </h2>
            
            <p className="text-ink-600 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed">
              Fikirlerinizi dinleyelim, hayallerinizdeki dijital çözümü birlikte tasarlayalım.
              <br className="hidden sm:block" />
              <span className="text-emerald-600 font-medium">Ücretsiz keşif görüşmesi</span> ile başlayın.
            </p>

            {/* Enhanced Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
              {/* Primary CTA Button */}
              <StarButton variant="primary" size="md" className="w-full sm:w-auto" href="/iletisim" title="Ücretsiz Görüşme">
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                Ücretsiz Görüşme
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </StarButton>

              {/* Secondary CTA Button */}
              <StarButton
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
                href="https://wa.me/905307464899?text=Merhaba%20Arlan%20Medya%2C%20hizmetleriniz%20hakk%C4%B1nda%20detayl%C4%B1%20bilgi%20almak%20istiyorum."
                title="WhatsApp ile İletişim"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                </span>
                WhatsApp
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </StarButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// MAIN CLIENT COMPONENT
// ============================================
export default function HakkimizdaClient() {
  return (
    <>
      <main className="relative z-10 min-h-screen">
        {/* Global Grid Pattern - Diğer sayfalarla aynı */}
        <div className="fixed inset-0 z-0 pointer-events-none" style={{
          backgroundImage: `linear-gradient(rgba(30, 79, 214, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 79, 214, 0.02) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
       
        
        <HeroSection />
        <FounderSection />
        <MissionVisionSection />
        <AboutSection />
        <TechSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
