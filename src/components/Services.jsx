import { motion } from 'framer-motion'
import {
  FaTruck,
  FaBuilding,
  FaBoxOpen,
  FaShieldAlt,
  FaClock,
  FaHeadset,
  FaWhatsapp,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaTruck,
  FaBuilding,
  FaBoxOpen,
  FaShieldAlt,
  FaClock,
  FaHeadset,
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0A0E1A 0%, #0F1629 50%, #0A0E1A 100%)' }}
      />

      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7B2FFF 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Lo que hacemos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Servicios a tu{' '}
            <span className="gradient-text">medida</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-[#8892B0] max-w-xl mx-auto"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Desde una pequeña mudanza hasta el traslado completo de tu empresa, tenemos la
            solución correcta para ti.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-7 group hover:border-[rgba(0,240,255,0.4)] hover:shadow-lg hover:shadow-[rgba(0,240,255,0.05)] transition-all duration-300 cursor-default"
              >
                {/* Icon */}
                <div className="mb-5 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[rgba(0,240,255,0.15)] to-[rgba(123,47,255,0.15)] border border-[rgba(0,240,255,0.2)] group-hover:border-[rgba(0,240,255,0.5)] transition-all duration-300">
                  {Icon && (
                    <Icon className="text-[#00F0FF] text-xl group-hover:scale-110 transition-transform duration-300" />
                  )}
                </div>

                <h3
                  className="text-lg font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors duration-300"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[#8892B0] text-sm leading-relaxed"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p
            className="text-[#8892B0] mb-6"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            ¿No encuentras lo que buscas? Escríbenos y personalizamos el servicio para ti.
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-lg transition-all duration-300 shadow-lg shadow-[rgba(37,211,102,0.3)] hover:scale-105"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <FaWhatsapp size={22} />
            Solicitar cotización
          </a>
        </motion.div>
      </div>
    </section>
  )
}
