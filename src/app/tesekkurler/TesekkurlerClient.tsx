'use client'

import React, { useEffect, useState } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { CheckCircle2, ArrowLeft, Home, Mail, MessageSquare, Sparkles, Heart, Star } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useLoading } from '../context/LoadingContext'
import StarButton from '../components/ui/star-button'

export default function TesekkurlerClient() {
  const reduce = useReducedMotion()
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()
  const { setIsLoading } = useLoading()

  useEffect(() => {
    setIsClient(true)
    // Sayfa yüklendiğinde global loading'i kapat
    setIsLoading(false)
    
    // Google Ads conversion event (Thank you page)
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'AW-17894365829/bZgyCJj0ufYbEIW12dRC',
        transaction_id: '',
      })
    }
  }, [setIsLoading])

  const motionIn = (delay = 0) =>
    reduce || !isClient
      ? { initial: undefined, animate: undefined, transition: undefined }
      : {
          initial: { opacity: 0, y: 20, scale: 0.95 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.6, delay },
        }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-ink-900">Yükleniyor...</div>
      </div>
    )
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-gradient-to-br from-white via-white to-white overflow-hidden relative">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-brand-100 to-navy-100 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-100 to-brand-100 rounded-full blur-3xl"></div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <m.div
              key={i}
              className="absolute w-2 h-2 bg-ink-200 rounded-full"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: [Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
                y: [Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800), Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800)],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 lg:pt-24">
          <m.div
            className="max-w-4xl mx-auto text-center"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Success Icon */}
            <m.div {...motionIn(0)} className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-r from-emerald-600 to-brand-400 rounded-full flex items-center justify-center shadow-2xl">
                  <CheckCircle2 className="w-16 h-16 text-white" />
                </div>
                <m.div
                  className="absolute -inset-4 border-2 border-ink-300 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <m.div
                  className="absolute -top-2 -right-2 w-8 h-8 bg-gold-600 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-4 h-4 text-white" />
                </m.div>
              </div>
            </m.div>

            {/* Main Message */}
            <m.h1 
              {...motionIn(0.1)} 
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 mb-6"
            >
              <span className="text-brand-600">
                Teşekkürler!
              </span>
            </m.h1>

            <m.div {...motionIn(0.2)} className="space-y-4 mb-12">
              <p className="text-xl sm:text-2xl text-ink-600 leading-relaxed">
                Formunuzu başarıyla aldık
              </p>
              <div className="flex items-center justify-center gap-2 text-lg text-ink-500">
                <Heart className="w-5 h-5 text-red-400" />
                <span>En kısa zamanda sizinle iletişime geçeceğiz</span>
                <Heart className="w-5 h-5 text-red-400" />
              </div>
            </m.div>

            {/* Info Cards */}
            <m.div {...motionIn(0.3)} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              <div className="bg-white backdrop-blur-sm border border-ink-200 rounded-2xl p-6 hover:bg-ink-100 transition-all duration-300">
                <Mail className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                <h3 className="font-display text-ink-900 font-semibold mb-2">E-posta Bildirimi</h3>
                <p className="text-ink-500 text-sm">E postanız başarı şekilde alındı</p>
              </div>

              <div className="bg-white backdrop-blur-sm border border-ink-200 rounded-2xl p-6 hover:bg-ink-100 transition-all duration-300">
                <MessageSquare className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-display text-ink-900 font-semibold mb-2">24 Saat İçinde</h3>
                <p className="text-ink-500 text-sm">İlk yanıtımızı alacaksınız</p>
              </div>

              <div className="bg-white backdrop-blur-sm border border-ink-200 rounded-2xl p-6 hover:bg-ink-100 transition-all duration-300">
                <Sparkles className="w-8 h-8 text-navy-600 mx-auto mb-3" />
                <h3 className="font-display text-ink-900 font-semibold mb-2">Ücretsiz Danışmanlık</h3>
                <p className="text-ink-500 text-sm">Projeniz için ön görüşme</p>
              </div>
            </m.div>

            {/* Action Buttons */}
            <m.div {...motionIn(0.4)} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <StarButton variant="primary" radius={28} href="/" title="Ana Sayfa">
                <Home className="w-5 h-5" />
                Ana Sayfa
                <m.span
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </m.span>
              </StarButton>

              <StarButton variant="secondary" radius={28} onClick={() => router.back()}>
                <ArrowLeft className="w-5 h-5" />
                Geri Dön
              </StarButton>
            </m.div>

            {/* Logo */}
            <m.div {...motionIn(0.5)} className="mt-12 flex justify-center">
              <img 
                src="/logolar/arlanlogonav.webp" 
                alt="Arlan Logo" 
                className="h-16 w-auto opacity-80 hover:opacity-100 transition-opacity duration-300 brightness-0"
              />
            </m.div>

            {/* Additional Info */}
            <m.div {...motionIn(0.6)} className="mt-12 pt-8 pb-8 border-t border-ink-200">
              <p className="text-ink-600 text-xs sm:text-sm">
                Acil bir durumunuz mu var? 
                <a href="tel:+905307464899" className="text-brand-600 hover:text-brand-800 ml-2 underline">
                  Hemen arayın: (530) 746 48 99
                </a>
              </p>
            </m.div>
          </m.div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>
    </LazyMotion>
  )
}
