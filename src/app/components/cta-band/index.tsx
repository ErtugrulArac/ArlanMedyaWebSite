import React from 'react'
import { ArrowRight, CheckCircle2, Phone, Shield, Clock } from 'lucide-react'
import StarButton from '../ui/star-button'

const WHATSAPP_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'

export default function CtaBand() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(60% 90% at 50% 0%, rgba(30, 79, 214, 0.38) 0%, rgba(30, 79, 214, 0) 70%)' }}
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-xs font-semibold text-navy-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              7/24 Destek · Ücretsiz Danışmanlık
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              Projenizi birlikte <span className="text-brand-300">gerçekleştirelim</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg">
              Fikirlerinizi dinleyelim, hayallerinizdeki dijital çözümü birlikte tasarlayalım. Ücretsiz keşif görüşmesi ile başlayın.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <StarButton
                variant="secondary"
                className="w-full sm:w-auto"
                href="/iletisim"
                title="Ücretsiz Görüşme"
              >
                <Phone className="h-4 w-4" />
                Ücretsiz Görüşme
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </StarButton>
              <StarButton
                variant="whatsapp"
                className="w-full sm:w-auto"
                href="https://wa.me/905307464899?text=Merhaba%20Arlan%20Medya%2C%20dijital%20hizmetleriniz%20hakk%C4%B1nda%20%C3%BCcretsiz%20dan%C4%B1%C5%9Fmanl%C4%B1k%20almak%20istiyorum."
                title="WhatsApp ile İletişim"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={WHATSAPP_PATH} />
                </svg>
                WhatsApp
              </StarButton>
            </div>

            <ul className="mt-9 flex flex-col items-center justify-center gap-3 border-t border-navy-800 pt-7 text-sm text-navy-300 sm:flex-row sm:gap-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-300" />200+ başarılı proje</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-brand-300" />%100 güvenli</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-300" />24 saat içinde yanıt</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
