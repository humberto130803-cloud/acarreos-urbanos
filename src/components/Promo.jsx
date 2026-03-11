import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar, FaBolt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(123,47,255,0.12) 0%, rgba(0,240,255,0.08) 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7B2FFF]/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 lg:p-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 bg-[rgba(0,240,255,0.1)] border border-[rgba(0,240,255,0.3)] text-[#00F0FF] text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <FaBolt className="text-yellow-400" />
            Oferta especial
          </div>

          <h2
            className="text-3xl lg:text-5xl font-extrabold text-white leading-tight mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Primera mudanza{' '}
            <span className="gradient-text">con descuento especial</span>
          </h2>

          <p
            className="text-[#8892B0] text-lg mb-8 max-w-xl mx-auto"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Menciona este sitio web al contactarnos y obtén un precio preferencial en tu primera
            mudanza residencial en Ciudad de Panamá.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['Mudanzas residenciales', 'Ciudad de Panamá', 'Precio especial', 'Sin compromisos'].map(
              (tag, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 rounded-full text-sm border border-[rgba(0,240,255,0.2)] text-[#8892B0] bg-[rgba(255,255,255,0.03)]"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-lg transition-all duration-300 shadow-xl shadow-[rgba(37,211,102,0.3)] hover:scale-105"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <FaWhatsapp size={24} />
            ¡Quiero mi descuento!
          </a>

          <p
            className="text-[#8892B0]/60 text-xs mt-5"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            * Aplica para mudanzas residenciales en Ciudad de Panamá. Consulta términos.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
