'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { SiInstagram, SiX, SiLinkedin } from 'react-icons/si'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: 'Anasayfa', href: '/' },
    { label: 'Hizmetler', href: '/hizmetlerimiz' },
    { label: 'Hakkımızda', href: '/hakkimizda' },
    { label: 'Süreç', href: '/surec' },
    { label: 'İletişim', href: '/iletisim' },
  ]

  const socialLinks = [
    { href: 'https://instagram.com/arlanmedya', label: 'Instagram', Icon: SiInstagram },
    { href: 'https://www.linkedin.com/company/arlan-medya/', label: 'LinkedIn', Icon: SiLinkedin },
    { href: 'https://twitter.com/arlanmedya', label: 'X', Icon: SiX },
  ]

  return (
    <footer className="relative overflow-hidden py-16 sm:py-20 border-t border-ink-200 bg-white">
      {/* Subtle static glow - reduced on mobile */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[300px] sm:h-[450px] rounded-full opacity-40 pointer-events-none" style={{ background: 'radial-gradient(closest-side, #DDE7FC 0%, rgba(221, 231, 252, 0.5) 45%, rgba(221, 231, 252, 0) 100%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Arlan Logo */}
        <div className="relative flex items-center justify-center mb-6 sm:mb-8">
          <div className="relative p-6 sm:p-8 footer-logo">
            <Image
              src="/logolar/arlanlogonav.webp"
              alt="Arlan Medya Logo"
              width={200}
              height={80}
              className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain brightness-0"
              priority
            />
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-6 sm:gap-8 mb-6 sm:mb-8">
          {socialLinks.map((social, i) => (
            <a
              key={i}
              href={social.href}
              title={social.label}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={social.label}
              className="text-ink-500 hover:text-brand-600 transition-colors duration-200"
            >
              <social.Icon className="w-6 h-6 sm:w-7 sm:h-7" />
            </a>
          ))}
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 lg:gap-x-12 gap-y-3 mb-6 sm:mb-8">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              title={link.label}
              className="text-ink-600 text-xs sm:text-sm font-medium hover:text-ink-900 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-ink-200 to-transparent mb-4" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p className="text-ink-500">
            © {currentYear} Arlan Medya. Tüm hakları saklıdır.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" title="Kullanım Şartları" className="text-ink-500 hover:text-ink-900 transition-colors duration-200">
              Kullanım Şartları
            </a>
            <a href="#" title="Gizlilik Politikası" className="text-ink-500 hover:text-ink-900 transition-colors duration-200">
              Gizlilik Politikası
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
