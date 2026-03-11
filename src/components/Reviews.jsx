import { motion } from 'framer-motion'
import { FaGoogle, FaQuoteLeft } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="py-24 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.06)',
        }}
      />
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 60%, rgba(0,240,255,0.06) 0%, transparent 55%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7B2FFF]/30 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 glass-card text-xs font-semibold tracking-widest uppercase text-[#00F0FF]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <FaGoogle className="text-[#4285F4]" />
            Reseñas de Google
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Lo que dicen{' '}
            <span className="gradient-text">nuestros clientes</span>
          </motion.h2>

          {/* Overall Rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mt-4"
          >
            <span
              className="text-5xl font-extrabold gradient-text"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              5.0
            </span>
            <div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>
              <p
                className="text-[#8892B0] text-sm mt-1"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                Calificación promedio en Google
              </p>
            </div>
          </motion.div>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card p-7 relative group hover:border-[rgba(0,240,255,0.4)] transition-all duration-300"
            >
              {/* Quote icon */}
              <FaQuoteLeft className="text-[#00F0FF]/20 text-3xl mb-4 group-hover:text-[#00F0FF]/40 transition-colors duration-300" />

              <StarRating count={review.stars} />

              <p
                className="text-[#E8EAF6] text-base leading-relaxed my-5 italic"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 border-t border-[rgba(255,255,255,0.08)] pt-5">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#7B2FFF] flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-[#0A0E1A] text-sm font-bold"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {review.avatar}
                  </span>
                </div>
                <div>
                  <p
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-[#8892B0] text-xs"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    Cliente verificado · Google
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p
            className="text-[#8892B0] text-sm"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            ¿Listo para tu próxima mudanza sin estrés?
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-7 py-3 rounded-full border border-[rgba(0,240,255,0.4)] text-[#00F0FF] font-semibold hover:bg-[rgba(0,240,255,0.08)] transition-all duration-300 neon-pulse"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Únete a nuestros clientes satisfechos →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
