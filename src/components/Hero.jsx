import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background Image with dark overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-[#0A0E1A]/80" />

      {/* Gradient mesh overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 15% 50%, rgba(123,47,255,0.25) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(0,240,255,0.15) 0%, transparent 45%)',
        }}
      />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Glowing orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, #7B2FFF, transparent)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, #00F0FF, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 glass-card text-xs font-semibold tracking-widest uppercase text-[#00F0FF]"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
          Ciudad de Panamá — Disponible Ahora
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Tu mudanza,{' '}
          <span className="gradient-text">sin estrés.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl lg:text-2xl text-[#8892B0] max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Mudanzas residenciales y comerciales en Panamá.{' '}
          <strong className="text-[#E8EAF6]">Rápidos, puntuales</strong> y con trato personalizado.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-lg transition-all duration-300 shadow-lg shadow-[rgba(37,211,102,0.3)] hover:shadow-[rgba(37,211,102,0.5)] hover:scale-105"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <FaWhatsapp size={24} className="group-hover:rotate-12 transition-transform" />
            ¡Cotizar por WhatsApp!
          </a>
          <a
            href="tel:64339295"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-[rgba(0,240,255,0.4)] text-[#00F0FF] font-semibold text-lg hover:bg-[rgba(0,240,255,0.08)] transition-all duration-300 neon-pulse"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Llamar: {siteConfig.business.phone}
          </a>
        </motion.div>

        {/* Star Rating */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-2"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">★</span>
            ))}
          </div>
          <span className="text-[#8892B0] text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>
            5.0 en Google · 100% recomendados
          </span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FaChevronDown className="text-[#00F0FF]/60 text-xl" />
        </motion.div>
      </motion.div>
    </section>
  )
}
