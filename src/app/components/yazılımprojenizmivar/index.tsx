import React from 'react'
import { ArrowRight, Zap, Shield, CheckCircle2, MessageCircle } from 'lucide-react'
import StarButton from '../ui/star-button'

export default function YazilimProjenizMiVar() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bottom WhatsApp CTA */}
        <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden p-1"
            style={{
              background: 'linear-gradient(135deg, rgba(31, 175, 85, 0.35), rgba(30, 79, 214, 0.25), rgba(183, 134, 31, 0.25))'
            }}
          >
            <div
              className="relative rounded-xl sm:rounded-2xl p-5 sm:p-8 lg:p-10 bg-white"
            >
              {/* Background glow */}
              <div className="absolute inset-0 overflow-hidden rounded-xl sm:rounded-2xl">
                <div className="absolute top-0 left-1/4 w-40 sm:w-60 h-40 sm:h-60 bg-emerald-100/60 rounded-full blur-[30px] sm:blur-[40px]" />
                <div className="absolute bottom-0 right-1/4 w-40 sm:w-60 h-40 sm:h-60 bg-brand-100/60 rounded-full blur-[30px] sm:blur-[40px]" />
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
                {/* Left Content */}
                <div className="text-center lg:text-left flex-1">
                  <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #1FAF55, #178F45)' }}
                    >
                      <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-ink-900">
                        Ücretsiz Danışmanlık
                      </h3>
                    </div>
                  </div>
                  <p className="text-ink-600 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                    Projenizi anlatalım, size özel çözüm ve fiyat teklifi sunalım.
                    <span className="text-emerald-700 font-semibold"> Hiçbir taahhüt yok!</span>
                  </p>
                </div>

                {/* Right - CTA */}
                <StarButton
                  variant="whatsapp"
                  className="whitespace-nowrap"
                  href="https://wa.me/905307464899?text=Merhaba%20Arlan%20Medya%2C%20dijital%20%C3%A7%C3%B6z%C3%BCmleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                  title="WhatsApp ile İletişim"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp&apos;tan Yazın
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </StarButton>
              </div>

              {/* Trust Badges */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-ink-200 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                {[
                  { icon: CheckCircle2, text: 'Ücretsiz Keşif Görüşmesi' },
                  { icon: Shield, text: 'Gizlilik Garantisi' },
                  { icon: Zap, text: 'Hızlı Yanıt' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-1.5 sm:gap-2 text-ink-600 text-xs sm:text-sm">
                    <item.icon size={14} className="text-emerald-600 sm:w-4 sm:h-4" />
                    <span>{item.text}</span>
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
