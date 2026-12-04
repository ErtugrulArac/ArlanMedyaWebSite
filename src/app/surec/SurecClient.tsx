'use client'

import React from 'react'
import { ArrowRight, Zap, Palette, Code2, Rocket, Check, ShieldCheck, Target, Gem, Handshake } from 'lucide-react'
import Footer from '../components/footer'
import StarButton from '../components/ui/star-button'
import ServiceSketch from '../components/ui/service-sketch'

// ============================================
// HERO - Bold & Eye-catching
// ============================================
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 sm:pt-20 pb-8 sm:pb-12">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Main Gradient Blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-linear-to-b from-brand-100/70 via-brand-50 to-transparent rounded-full blur-[120px]" />
        
        {/* Gradient Lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-200 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Content */}
          <div>
            {/* Main Title with Gradient Animation */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-black leading-[1.05] mb-6 sm:mb-8 font-display">
              <span className="text-ink-900">Hayal Et,</span>
              <br />
              <span className="relative inline-block">
                <span className="text-brand-600">
                  Biz Yapalım
                </span>
                {/* Underline decoration */}
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8C50 2 100 2 150 8C200 14 250 6 298 8" stroke="#BCCFF8" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-ink-600 leading-relaxed mb-8 sm:mb-10 max-w-lg">
              4 adımda fikirlerinizi <span className="text-brand-600 font-semibold">dijital başyapıtlara</span> dönüştürüyoruz. 
              Strateji, tasarım, geliştirme ve lansman - hepsi tek çatı altında.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <StarButton variant="primary" radius={16} href="/iletisim" title="Ücretsiz Danışmanlık">
                Ücretsiz Danışmanlık
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </StarButton>
              <StarButton variant="secondary" radius={16} href="/hizmetlerimiz" title="Portföyü Gör">
                Portföyü Gör
              </StarButton>
            </div>
          </div>
          
          {/* Right - Animated Stats Cards */}
          <div className="relative mt-12 lg:mt-0">
            {/* Main Stats Card */}
            <div className="relative p-4 sm:p-5 rounded-3xl bg-white border border-ink-200 shadow-card">
              <div className="sketch-paper relative aspect-12/7 overflow-hidden rounded-2xl border border-ink-200">
                <div className="absolute inset-0 p-3 sm:p-5">
                  <ServiceSketch variant="process" />
                </div>
              </div>

              <div className="mt-4 sm:mt-5 grid grid-cols-4 divide-x divide-ink-200">
                {['Keşif', 'Tasarım', 'Geliştirme', 'Lansman'].map((step, i) => (
                  <div key={step} className="px-2 sm:px-3 text-center">
                    <div className="font-display text-xs sm:text-sm font-bold text-brand-600">0{i + 1}</div>
                    <div className="text-[11px] sm:text-sm font-medium text-ink-700">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// PROCESS - Interactive Timeline
// ============================================
const ProcessSection = () => {
  const steps = [
    {
      num: '01',
      title: 'Keşif & Analiz',
      subtitle: 'İhtiyaçlarınızı Anlıyoruz',
      description: 'İş hedeflerinizi, hedef kitlenizi ve rekabet ortamınızı derinlemesine analiz ediyoruz. Size özel bir strateji ve yol haritası oluşturuyoruz.',
      icon: Zap,
      color: '#1E4FD6',
      gradient: 'from-brand-600 to-brand-400',
      duration: '1-2 Hafta'
    },
    {
      num: '02',
      title: 'Tasarım & UX',
      subtitle: 'Görselleştiriyoruz',
      description: 'Kullanıcı deneyimini merkeze alarak wireframe\'ler ve göz alıcı arayüz tasarımları oluşturuyoruz. Her piksel mükemmel olana kadar iterasyon yapıyoruz.',
      icon: Palette,
      color: '#2C4063',
      gradient: 'from-navy-600 to-[#9333EA]',
      duration: '2-3 Hafta'
    },
    {
      num: '03',
      title: 'Geliştirme',
      subtitle: 'Hayata Geçiriyoruz',
      description: 'En güncel teknolojilerle hızlı, güvenli ve ölçeklenebilir çözümler geliştiriyoruz. Temiz kod ve best practice\'ler bizim işimiz.',
      icon: Code2,
      color: '#B7861F',
      gradient: 'from-gold-600 to-gold-400',
      duration: '4-8 Hafta'
    },
    {
      num: '04',
      title: 'Lansman & Destek',
      subtitle: 'Yayına Alıyoruz',
      description: 'Projenizi canlıya alıyor, eğitim veriyor ve 7/24 teknik destek ile yanınızda olmaya devam ediyoruz.',
      icon: Rocket,
      color: '#16A34A',
      gradient: 'from-emerald-600 to-[#16A34A]',
      duration: 'Süresiz'
    }
  ]

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-navy-50 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-50 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-50 border border-navy-200 mb-6">
            <span className="text-sm font-medium text-navy-600">Sürecimiz</span>
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-ink-900 mb-6 font-display">
            4 Adımda{' '}
            <span className="text-brand-600">
              Başarıya
            </span>
          </h2>
          <p className="text-xl text-ink-600 max-w-2xl mx-auto">
            Her aşamada şeffaf iletişim ve işbirliği ile projenizi birlikte şekillendiriyoruz
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <div 
              key={step.num}
              className="group relative"
            >
              {/* Glow on hover */}
              <div className={`absolute -inset-1 bg-linear-to-r ${step.gradient} rounded-[2rem] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative h-full p-8 rounded-[2rem] bg-linear-to-br from-ink-200 to-white border border-ink-200 hover:border-ink-300 transition-all duration-500 overflow-hidden">
                {/* Large Background Number */}
                <div className="absolute -right-4 -top-4 text-[180px] font-black text-ink-100 leading-none pointer-events-none select-none">
                  {step.num}
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${step.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`} style={{ boxShadow: `0 10px 40px -10px ${step.color}50` }}>
                      <step.icon className="w-8 h-8 text-ink-900" />
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-ink-50 border border-ink-200">
                      <span className="text-sm font-medium text-ink-600">{step.duration}</span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <div className="mb-4">
                    <h3 className="font-display text-2xl font-bold text-ink-900 mb-1">{step.title}</h3>
                    <p className="text-sm font-medium" style={{ color: step.color }}>{step.subtitle}</p>
                  </div>
                  
                  {/* Description */}
                  <p className="text-ink-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// WHY US - Premium Corporate Section
// ============================================
const WhyUsSection = () => {
  const stats = [
    { value: '100+', label: 'Başarılı Proje', suffix: '' },
    { value: '5', label: 'Yıllık Deneyim', suffix: '+' },
    { value: '97', label: 'Müşteri Memnuniyeti', suffix: '%' },
    { value: '30', label: 'Kurumsal Müşteri', suffix: '+' },
  ]

  const values = [
    {
      icon: ShieldCheck,
      title: 'Güvenilirlik',
      description: 'Verdiğimiz her söz, imzaladığımız bir taahhüttür. Zamanında teslimat ve kalite garantisi.',
    },
    {
      icon: Target,
      title: 'Sonuç Odaklılık',
      description: 'Sadece estetik değil, ölçülebilir iş sonuçları üreten stratejik çözümler geliştiriyoruz.',
    },
    {
      icon: Gem,
      title: 'Premium Kalite',
      description: 'Her projede mükemmellik arayışı. Detaylara verilen özen, markanızı yansıtan işçilik.',
    },
    {
      icon: Handshake,
      title: 'Stratejik Ortaklık',
      description: 'Tek seferlik iş değil, uzun vadeli iş ortaklığı. Büyümenizde yanınızdayız.',
    },
  ]

  return (
    <section className="py-32 sm:py-40 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-b from-white via-white to-white" />
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-ink-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-ink-200 to-transparent" />
        {/* Subtle pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left - Brand Showcase */}
          <div className="relative">
            {/* Logo Card */}
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-linear-to-r from-brand-100 via-navy-100 to-gold-100 rounded-[3rem] blur-3xl opacity-50" />
              
              {/* Main Card */}
              <div className="relative p-10 sm:p-12 rounded-[2.5rem] bg-linear-to-br from-ink-200 to-white border border-ink-200 backdrop-blur-sm">
                {/* Corner Accents */}
                <div className="absolute top-0 left-8 w-20 h-px bg-linear-to-r from-brand-600 to-transparent" />
                <div className="absolute top-0 left-8 w-px h-20 bg-linear-to-b from-brand-600 to-transparent" />
                <div className="absolute bottom-0 right-8 w-20 h-px bg-linear-to-l from-gold-600 to-transparent" />
                <div className="absolute bottom-0 right-8 w-px h-20 bg-linear-to-t from-gold-600 to-transparent" />
                
                {/* Logo */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <img 
                      src="/logolar/arlanlogonav.webp" 
                      alt="Arlan Medya" 
                      className="h-16 sm:h-20 w-auto brightness-0"
                    />
                    {/* Logo glow */}
                    <div className="absolute inset-0 bg-navy-100 blur-2xl" />
                  </div>
                </div>
                
                {/* Tagline */}
                <div className="text-center mb-10">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 mb-3">
                    Dijital Mükemmellik
                  </h3>
                  <p className="text-ink-500 text-lg">
                    2021'den beri premium dijital çözümler
                  </p>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, i) => (
                    <div 
                      key={i}
                      className="relative p-5 rounded-2xl bg-white border border-ink-200 text-center group hover:bg-white hover:border-ink-200 transition-all"
                    >
                      <div className="text-3xl sm:text-4xl font-black text-ink-900 mb-1">
                        {stat.value}<span className="text-navy-600">{stat.suffix}</span>
                      </div>
                      <div className="text-sm text-ink-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Right - Values */}
          <div>
            {/* Section Header */}
            <div className="mb-12">
              <h2 className="text-5xl sm:text-6xl font-black text-ink-900 leading-tight mb-6 font-display">
                Markanızı Geleceğe
                <span className="block mt-2 text-brand-600">
                  Taşıyoruz
                </span>
              </h2>
              <p className="text-lg text-ink-600 leading-relaxed">
                5 yılı aşkın deneyimimizle, markaların dijital dönüşüm yolculuğunda 
                güvenilir iş ortağı olmaya devam ediyoruz.
              </p>
            </div>
            
            {/* Values List */}
            <div className="space-y-6">
              {values.map((value, i) => (
                <div 
                  key={i}
                  className="group flex gap-5 p-5 rounded-2xl hover:bg-ink-50 transition-all cursor-default"
                >
                  {/* Icon */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-linear-to-br from-navy-100 to-gold-50 border border-ink-200 flex items-center justify-center group-hover:scale-110 group-hover:border-navy-300 transition-all">
                    <value.icon className="w-6 h-6 text-navy-600" />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h4 className="font-display text-lg font-bold text-ink-900 mb-1 group-hover:text-navy-600 transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-ink-500 leading-relaxed text-sm">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-10 pt-8 border-t border-ink-200">
              <div className="flex flex-wrap gap-6 text-sm text-ink-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>NDA Korumalı</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Fatura Garantili</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Sözleşmeli Çalışma</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// CUSTOM STYLES
// ============================================
const customStyles = `
  @keyframes gradient {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  .animate-gradient {
    animation: gradient 3s ease infinite;
  }
`

// ============================================
// MAIN CLIENT COMPONENT
// ============================================
export default function SurecClient() {
  return (
    <>
      <style jsx global>{customStyles}</style>
      <main className="min-h-screen relative overflow-x-hidden">
        <HeroSection />
        <ProcessSection />
        <WhyUsSection />
        <Footer />
      </main>
    </>
  )
}
