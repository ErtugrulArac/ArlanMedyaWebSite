import React from 'react'
import { ArrowRight, Sparkles, Zap, Shield, Code2 } from 'lucide-react'

// Premium 3D Logo Platform Component
const Rotating3DCube = React.memo(() => {
  return (
    <div className="relative w-56 h-56 sm:w-60 sm:h-60 lg:w-72 lg:h-72">
      {/* Background Glow Effects */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30, 79, 214, 0.10) 0%, rgba(30, 79, 214, 0) 65%)' }}
      />

      {/* Outer Rotating Ring */}
      <div className="absolute inset-0 animate-spin-slow">
        <div className="absolute inset-0 rounded-full border border-dashed border-brand-300" />
        {/* Orbiting Dots */}
        {[0, 90, 180, 270].map((deg, i) => (
          <div key={i} className="absolute inset-0" style={{ transform: `rotate(${deg}deg)` }}>
            <span
              className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ring-4 ${
                i % 2 === 0 ? 'bg-brand-600 ring-brand-100' : 'bg-gold-500 ring-gold-100'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Secondary Ring */}
      <div className="absolute inset-[16%] rounded-full border border-ink-200 bg-white/40" />

      {/* Main Platform */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-float">
          <div
            className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-3xl bg-white border border-ink-200 flex items-center justify-center"
            style={{ boxShadow: '0 1px 2px rgba(14, 23, 38, 0.05), 0 18px 40px -16px rgba(30, 79, 214, 0.35)' }}
          >
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_30%,rgba(30,79,214,0.07),transparent_70%)]" />
            <img
              src="/logolar/arlanlogonav.webp"
              alt="Arlan Logo"
              className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain brightness-0"
            />
            <span className="absolute -bottom-px left-1/2 -translate-x-1/2 h-[3px] w-10 rounded-full bg-brand-600" />
          </div>
        </div>
      </div>

      {/* Floating Icons Around */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '85.36%', top: '14.64%' }}>
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-white border border-brand-200 shadow-card animate-float"
          style={{ animationDelay: '0s' }}
        >
          <Code2 className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-brand-600" strokeWidth={2} />
        </div>
      </div>
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '14.64%', top: '85.36%' }}>
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-white border border-gold-200 shadow-card animate-float-delayed"
          style={{ animationDelay: '0.6s' }}
        >
          <Zap className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-gold-600" strokeWidth={2} />
        </div>
      </div>
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '14.64%', top: '14.64%' }}>
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-white border border-ink-200 shadow-card animate-float-delayed"
          style={{ animationDelay: '1.2s' }}
        >
          <Shield className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-navy-600" strokeWidth={2} />
        </div>
      </div>
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: '85.36%', top: '85.36%' }}>
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-white border border-brand-200 shadow-card animate-float"
          style={{ animationDelay: '0.9s' }}
        >
          <Sparkles className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-brand-600" strokeWidth={2} />
        </div>
      </div>
    </div>
  )
})
Rotating3DCube.displayName = 'Rotating3DCube'

// Animated Text Line Component
const AnimatedTextLine = ({
  children,
  delay = 0,
  className = ""
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) => {
  return (
    <div
      className={`overflow-hidden animate-fade-in ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="animate-slide-up" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  )
}

// Highlight Text Component
const HighlightText = ({
  children,
  color = "#1E4FD6"
}: {
  children: React.ReactNode
  color?: string
}) => {
  return (
    <span
      className="relative inline-block"
      style={{ color }}
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full animate-expand-width"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}40)` }}
      />
    </span>
  )
}

// Content Data
const contentSections = [
  {
    title: "Teknoloji",
    highlight: "Modern Stack",
    description: "React, Node.js, TypeScript, Python, Docker ve Kubernetes gibi en güncel teknolojileri kullanıyoruz. Ölçeklenebilir, güvenilir ve bakım yapılabilir kod yazma konusunda uzmanız.",
    color: "#1E4FD6"
  },
  {
    title: "Kalite",
    highlight: "Garantili",
    description: "Otomatik test, code review, kontinyu entegrasyon ve devops best practices ile %99.9 uptime ve kusursuz kodlama sağlıyoruz. Hata yoktur, sadece sürprizler olur.",
    color: "#2C4063"
  },
  {
    title: "Deneyim",
    highlight: "Kanıtlanmış",
    description: "10+ yıllık yazılım geliştirme tecrübesi, 50+ başarıyla tamamlanmış proje ve memnun müşteriler. E-commerce, SaaS, kurumsal uygulamalar ve dijital yönetim sistemlerinde uzman ekip.",
    color: "#9A6B14"
  },
  {
    title: "Destek",
    highlight: "Sürekli",
    description: "Geliştirmeden sonra da yanınız olmaya devam ediyoruz. Sistem monitoring, security updates, bug fixes ve yeni feature geliştirme için 7/24 erişilebilir bir ekip.",
    color: "#183FAE"
  }
]

// Main Component
const NedenBiz = () => {
  return (
    <section
      id="neden-biz"
      className="relative py-16 sm:py-24 md:py-28 overflow-hidden"
      aria-labelledby="why-us-title"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(30, 79, 214, 0.05), transparent)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with 3D Cube */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 mb-12 sm:mb-20">
          {/* 3D Rotating Cube - Visible on all screens */}
          <div className="flex-shrink-0 animate-fade-in">
            <Rotating3DCube />
          </div>

          {/* Title Section */}
          <div className="text-center lg:text-left">
            <AnimatedTextLine delay={0.2}>
              <h2
                id="why-us-title"
                className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-ink-900 leading-[1.15] mb-4"
              >
                Yazılım Projelerinizde
                <br />
                <span className="text-brand-600">
                  Güvenilir Partner
                </span>
              </h2>
            </AnimatedTextLine>

            <AnimatedTextLine delay={0.4}>
              <p className="text-sm sm:text-base lg:text-lg text-ink-600 max-w-lg leading-relaxed">
                Bizimle çalışmak, yalnızca bir hizmet almak değil; dijital dönüşüm yolculuğunuzda sizi anlayan, yön veren ve birlikte büyüyen bir stratejik ortak kazanmaktır.
              </p>
            </AnimatedTextLine>
          </div>
        </div>

        {/* Content Sections - Clean Typography */}
        <div className="space-y-10 sm:space-y-16">
          {contentSections.map((section, index) => (
            <article
              key={section.title}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-4 sm:gap-6 lg:gap-12 items-start animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Section Label */}
              <div className={`lg:w-1/4 ${index % 2 === 1 ? 'lg:text-right' : ''}`}>
                <div className="inline-flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  <span
                    className="font-display text-4xl sm:text-5xl lg:text-5xl font-extrabold"
                    style={{ color: section.color }}
                  >
                    0{index + 1}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-3/4">
                <AnimatedTextLine delay={0.1}>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-ink-900 mb-2 sm:mb-3 leading-tight pb-1">
                    <HighlightText color={section.color}>{section.highlight}</HighlightText>
                    {' '}Çalışma Prensibi
                  </h3>
                </AnimatedTextLine>

                <AnimatedTextLine delay={0.2}>
                  <p className="text-xs sm:text-sm lg:text-base text-ink-600 leading-relaxed max-w-xl">
                    {section.description}
                  </p>
                </AnimatedTextLine>

                {/* Decorative Line */}
                <div
                  className="mt-4 sm:mt-6 h-px max-w-xs sm:max-w-md animate-expand-width"
                  style={{
                    background: `linear-gradient(90deg, ${section.color}55, transparent)`,
                    animationDelay: '0.4s'
                  }}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Quote Section */}
        <div className="mt-24 sm:mt-32 text-center animate-fade-in">
          <blockquote className="relative max-w-4xl mx-auto">
            {/* Quote Mark */}
            <span
              className="absolute -top-8 left-1/2 -translate-x-1/2 font-display text-8xl sm:text-9xl text-brand-600 opacity-10"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <AnimatedTextLine delay={0.1}>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-ink-900 leading-relaxed">
                Başarı, zamanla yoğrulan kusursuz stratejinin sakin zaferidir
                <span className="text-brand-600"> Biz yalnızca pazarlama yapmıyor markanıza güven veren bir gelecek  </span>
                yazıyoruz.
              </p>
            </AnimatedTextLine>

            <footer className="mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="inline-flex items-center gap-4">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-ink-300 to-transparent" />
                <span className="text-ink-500 text-sm font-semibold tracking-wide">
                  ARLAN MEDYA EKİBİ
                </span>
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-ink-300 to-transparent" />
              </div>
            </footer>
          </blockquote>
        </div>

        {/* CTA */}
        <div className="mt-16 sm:mt-20 text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <a
            href="/iletisim"
            title="Birlikte Çalışalım"
            className="group inline-flex items-center gap-3 text-lg font-semibold text-brand-600 hover:text-brand-800 transition-colors duration-300"
          >
            <span>Birlikte çalışalım</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-2 transition-transform"
            />
          </a>
        </div>
      </div>

      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Arlan Medya",
            "description": "Premium dijital pazarlama ve web tasarım ajansı",
            "foundingDate": "2018",
            "slogan": "Dijitalde başarı, doğru partnerle başlar"
          })
        }}
      />
    </section>
  )
}

export default NedenBiz
