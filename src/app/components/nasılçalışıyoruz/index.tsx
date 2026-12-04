'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Search, 
  Lightbulb, 
  Palette, 
  Rocket, 
  BarChart3,
  ArrowRight
} from 'lucide-react'
import StarButton from '../ui/star-button'

// Process Step Data
const processSteps = [
  {
    id: 1,
    title: "Keşif & Gereksinimler",
    description: "Projenizin hedeflerini, işletme gereksinimlerini ve teknik özellikleri detaylı olarak analiz ediyoruz. Tarafınızdan beklentileri tam olarak anladığımızdan emin oluyoruz.",
    icon: Search,
    color: "#1E4FD6",
    gradient: "from-brand-600 to-brand-400",
  },
  {
    id: 2,
    title: "Mimari & Planlama",
    description: "Teknoloji stack'i seçiyoruz, sistem mimarisini tasarlıyoruz, veritabanı şemasını oluşturuyoruz ve geliştirme yol haritasını hazırlıyoruz.",
    icon: Lightbulb,
    color: "#B7861F",
    gradient: "from-gold-500 to-gold-300",
  },
  {
    id: 3,
    title: "Geliştirme & Kodlama",
    description: "Profesyonel geliştiricilerimiz en iyi uygulamaları izleyerek, test edilebilir ve ölçeklenebilir kod yazıyoruz. Code review sürecini katı şekilde takip ediyoruz.",
    icon: Palette,
    color: "#2C4063",
    gradient: "from-navy-600 to-navy-400",
  },
  {
    id: 4,
    title: "Test & Kalite Kontrol",
    description: "Birim testler, entegrasyon testleri ve sistem testlerini yapıyoruz. Performans, güvenlik ve uyumluluğu kapsamlı şekilde test ediyoruz.",
    icon: Rocket,
    color: "#183FAE",
    gradient: "from-brand-700 to-navy-400",
  },
  {
    id: 5,
    title: "Dağıtım & Destek",
    description: "Yayına geçişten sonra da yanınızdayız; sitenizin veya sisteminizin güvenli, güncel ve sorunsuz çalışmasını sağlıyoruz.",
    icon: BarChart3,
    color: "#3E5479",
    gradient: "from-navy-500 to-brand-400",
  }
]

// Animated Connection Line
const ConnectionLine = ({ index, isInView }: { index: number, isInView: boolean }) => {
  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 hidden lg:block" style={{ top: '64px', width: '2px', height: 'calc(100% + 80px)', zIndex: -1 }}>
      <motion.div
        className="w-full h-full bg-gradient-to-b from-brand-300 to-transparent"
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
      />
    </div>
  )
}

// Process Step Card Component
const ProcessStepCard = ({ 
  step, 
  index, 
  isEven,
  isLast
}: { 
  step: typeof processSteps[0]
  index: number
  isEven: boolean
  isLast: boolean
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })
  
  const Icon = step.icon

  return (
    <motion.article
      ref={cardRef}
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    >
      {/* Desktop Connection Line */}
      <ConnectionLine index={index} isInView={isInView} />

      {/* Mobile Layout */}
      <div className="lg:hidden relative flex gap-3">
        {/* Mobile Timeline - Left Side */}
        <div className="flex flex-col items-center">
          {/* Step Circle */}
          <motion.div
            className="relative z-10 flex-shrink-0"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.1, type: "spring", stiffness: 200 }}
          >
            <div 
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border-2"
              style={{ 
                borderColor: step.color,
                background: `linear-gradient(135deg, ${step.color}14, #FFFFFF)`,
                backgroundColor: '#FFFFFF',
                boxShadow: `0 4px 10px -4px ${step.color}40`
              }}
            >
              <span 
                className="text-sm sm:text-base font-bold"
                style={{ color: step.color }}
              >
                {step.id}
              </span>
            </div>
          </motion.div>
          
          {/* Connecting Line */}
          {!isLast && (
            <motion.div
              className="w-0.5 flex-1 min-h-[1.5rem] mt-1.5"
              style={{ 
                background: `linear-gradient(to bottom, ${step.color}30, ${processSteps[index + 1]?.color || step.color}30)`
              }}
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
            />
          )}
        </div>
        
        {/* Mobile Card Content */}
        <div className="flex-1 pb-4 min-w-0">
          <motion.div
            className="group relative p-3 sm:p-4 rounded-lg overflow-hidden"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E3E7ED',
              boxShadow: '0 1px 2px rgba(14, 23, 38, 0.04), 0 4px 12px -6px rgba(14, 23, 38, 0.08)',
            }}
            whileHover={{ 
              boxShadow: `0 12px 24px -12px ${step.color}40`,
              borderColor: `${step.color}40`
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-[0.03]`}
            />
            
            {/* Corner Accent */}
            <div
              className="absolute left-0 top-0 w-20 h-20"
              style={{
                background: `radial-gradient(circle at 0% 0%, ${step.color}12, transparent 70%)`,
              }}
            />

            {/* Icon & Title */}
            <div className="relative flex items-center gap-2 mb-2">
              <motion.div
                className="p-2 rounded-md flex-shrink-0"
                style={{ 
                  background: `${step.color}12`,
                }}
              >
                <Icon 
                  size={18} 
                  style={{ color: step.color }}
                  strokeWidth={1.5}
                />
              </motion.div>
              <h3 className="font-display text-base sm:text-lg font-bold text-ink-900 leading-tight">
                {step.title}
              </h3>
            </div>

            {/* Description */}
            <p className="relative text-ink-600 leading-relaxed text-xs sm:text-sm">
              {step.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className={`hidden lg:flex items-center gap-12 ${
        isEven ? 'flex-row-reverse' : ''
      }`}>
        {/* Timeline Node - Center */}
        <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
          <motion.div
            className="relative"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 + 0.2, type: "spring", stiffness: 200 }}
          >
            {/* Outer Glow */}
            <motion.div
              className="absolute inset-0 rounded-full blur-xl"
              style={{ backgroundColor: `${step.color}22` }}
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Main Circle */}
            <div 
              className="relative w-16 h-16 rounded-full flex items-center justify-center border-2"
              style={{ 
                borderColor: step.color,
                background: `linear-gradient(135deg, ${step.color}14, #FFFFFF)`,
                backgroundColor: '#FFFFFF',
                boxShadow: `0 10px 24px -10px ${step.color}66, 0 0 0 6px #FFFFFF`
              }}
            >
              <span 
                className="text-xl font-bold"
                style={{ color: step.color }}
              >
                {step.id}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Card Content */}
        <div className={`w-[calc(50%-4rem)] ${isEven ? 'text-right' : 'text-left'}`}>
          <motion.div
            className="group relative p-6 xl:p-8 rounded-2xl overflow-hidden"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E3E7ED',
              boxShadow: '0 1px 2px rgba(14, 23, 38, 0.04), 0 8px 24px -12px rgba(14, 23, 38, 0.12)',
            }}
            whileHover={{ 
              y: -5,
              boxShadow: `0 24px 40px -20px ${step.color}55`,
              borderColor: `${step.color}40`
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Background Gradient Effect */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
            />
            
            {/* Animated Corner Accent */}
            <div
              className={`absolute ${isEven ? 'right-0' : 'left-0'} top-0 w-24 h-24`}
              style={{
                background: `radial-gradient(circle at ${isEven ? '100% 0%' : '0% 0%'}, ${step.color}15, transparent 70%)`,
              }}
            />

            {/* Icon & Title */}
            <div className={`flex items-center gap-4 mb-4 ${isEven ? 'flex-row-reverse' : ''}`}>
              <motion.div
                className="p-3 rounded-xl"
                style={{ 
                  background: `${step.color}15`,
                  boxShadow: `0 0 20px ${step.color}10`
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Icon 
                  size={28} 
                  style={{ color: step.color }}
                  strokeWidth={1.5}
                />
              </motion.div>
              <h3 className="font-display text-xl xl:text-2xl font-bold text-ink-900">
                {step.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-ink-600 leading-relaxed text-sm xl:text-base">
              {step.description}
            </p>
          </motion.div>
        </div>

        {/* Empty Space for Timeline Alignment */}
        <div className="w-[calc(50%-4rem)]" />
      </div>
    </motion.article>
  )
}

// Main Component
const NasilCalisiyoruz = () => {
  const router = useRouter()
  const containerRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" })
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section 
      ref={containerRef}
      id="nasil-calisiyoruz"
      className="relative py-12 sm:py-16 md:py-20 overflow-hidden"
      aria-labelledby="process-title"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(30, 79, 214, 0.07) 0%, transparent 70%)',
            y: backgroundY
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(183, 134, 31, 0.06) 0%, transparent 70%)',
            y: backgroundY
          }}
        />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14,23,38,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,23,38,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          className="text-center mb-6 sm:mb-8 lg:mb-10 pt-8 sm:pt-12 lg:pt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          {/* Main Title */}
          <h2 
            id="process-title"
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold"
          >
            <span className="text-ink-900">Yazılım Geliştirme </span>
            <span className="text-brand-600">
              Sürecimiz
            </span>
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Center Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px">
            <motion.div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(30, 79, 214, 0.25) 10%, rgba(30, 79, 214, 0.25) 90%, transparent)'
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          {/* Process Steps */}
          <div className="space-y-0 lg:space-y-20">
            {processSteps.map((step, index) => (
              <ProcessStepCard
                key={step.id}
                step={step}
                index={index}
                isEven={index % 2 === 1}
                isLast={index === processSteps.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 sm:mt-20 md:mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <p className="text-ink-600 text-sm sm:text-base">
              Projenizi konuşmaya hazır mısınız?
            </p>
            <StarButton
              variant="primary"
              size="md"
              radius={24}
              onClick={() => {
                router.push('/iletisim')
              }}
            >
              Ücretsiz Danışmanlık
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </StarButton>
          </div>
        </motion.div>
      </div>

      {/* Schema.org Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Arlan Medya - Dijital Pazarlama Süreci",
            "description": "Arlan Medya'nın beş adımlık dijital pazarlama metodolojisi",
            "step": processSteps.map((step, index) => ({
              "@type": "HowToStep",
              "position": index + 1,
              "name": step.title,
              "text": step.description
            }))
          })
        }}
      />
    </section>
  )
}

export default NasilCalisiyoruz
