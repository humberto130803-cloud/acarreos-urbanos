import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-24 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.12)',
        }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(123,47,255,0.3) 0%, rgba(0,240,255,0.1) 40%, transparent 70%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7B2FFF]/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.06 }}
                className="text-yellow-400 text-2xl"
              >
                ★
              </motion.span>
            ))}
          </div>

          <h2
            className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            ¿Listo para tu{' '}
            <span className="gradient-text">mudanza perfecta?</span>
          </h2>

          <p
            className="text-xl text-[#8892B0] mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Contáctanos hoy y recibe tu cotización sin compromiso. Rápido, puntual y sin
            contratiempos — eso es Acarreos Urbanos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-10 py-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xl transition-all duration-300 shadow-2xl shadow-[rgba(37,211,102,0.4)] hover:scale-105"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <FaWhatsapp size={26} className="group-hover:rotate-12 transition-transform" />
              ¡Cotizar por WhatsApp!
            </a>
            <a
              href="tel:64339295"
              className="flex items-center gap-3 px-10 py-5 rounded-full border-2 border-[rgba(0,240,255,0.5)] text-[#00F0FF] font-bold text-xl hover:bg-[rgba(0,240,255,0.1)] transition-all duration-300 neon-pulse"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <FaPhone size={20} />
              {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
