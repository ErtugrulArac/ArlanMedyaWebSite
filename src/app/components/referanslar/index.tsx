'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import StarButton from '../ui/star-button'

// Referans logoları - placeholder olarak kullanılacak, gerçek logolar eklenecek
const referanslar = [
  { name: 'Şirket 1', logo: '/referanslar/1.webp' },
  { name: 'Şirket 2', logo: '/referanslar/2.webp' },
  { name: 'Şirket 3', logo: '/referanslar/3.webp' },
  { name: 'Şirket 4', logo: '/referanslar/4.webp' },
  { name: 'Şirket 5', logo: '/referanslar/5.webp' },
  { name: 'Şirket 6', logo: '/referanslar/6.webp' },
  { name: 'Şirket 7', logo: '/referanslar/7.webp' },
  { name: 'Şirket 8', logo: '/referanslar/8.webp' },
  { name: 'Şirket 9', logo: '/referanslar/9.webp' },
  { name: 'Şirket 10', logo: '/referanslar/10.webp' },
  { name: 'Şirket 11', logo: '/referanslar/11.webp' },
]

export default function Referanslar() {
  // Inject keyframes for animations
  useEffect(() => {
    const styleId = 'referanslar-animations'
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style')
      style.id = styleId
      style.textContent = `
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `
      document.head.appendChild(style)
    }
  }, [])

  // Double the array for seamless loop
  const doubledReferanslar = [...referanslar, ...referanslar]

  return (
    <section className="relative py-24 sm:py-28 overflow-hidden">
      {/* Content container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-5xl font-extrabold text-ink-900 mb-2">
            Referanslarımız
          </h2>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-600">
            Birlikte Büyüyoruz
          </p>
        </div>

        {/* Logos Container */}
        <div className="relative">
          {/* Marquee Container */}
          <div className="relative py-8 sm:py-12">
            {/* Scrolling logos */}
            <div className="overflow-hidden">
              <div 
                className="flex items-center justify-center gap-6 sm:gap-8 md:gap-12"
                style={{
                  animation: 'marquee 25s linear infinite',
                  width: 'fit-content',
                }}
              >
                {doubledReferanslar.map((ref, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white border border-ink-200 shadow-card flex items-center justify-center transition-all duration-300 hover:border-brand-300 hover:scale-110 group"
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                      <Image
                        src={ref.logo}
                        alt={ref.name}
                        width={80}
                        height={80}
                        className="object-contain w-full h-full rounded-full"
                        unoptimized
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12 sm:mt-16">
          <StarButton variant="primary" size="md" radius={24} href="/iletisim" title="Siz de Katılın">
            Siz de Katılın
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </StarButton>
        </div>
      </div>
    </section>
  )
}
