import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0A0E1A 0%, #0D1220 100%)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.3), transparent)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Encuéntranos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Contáctanos{' '}
            <span className="gradient-text">hoy mismo</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-2 space-y-5">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 flex gap-4 hover:border-[rgba(0,240,255,0.4)] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[rgba(0,240,255,0.2)] to-[rgba(123,47,255,0.2)] flex items-center justify-center flex-shrink-0 border border-[rgba(0,240,255,0.2)]">
                <FaMapMarkerAlt className="text-[#00F0FF]" />
              </div>
              <div>
                <p
                  className="text-white font-semibold mb-1"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Dirección
                </p>
                <p
                  className="text-[#8892B0] text-sm"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {siteConfig.business.address}
                </p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.a
              href={`tel:${siteConfig.business.phone.replace(/-/g, '')}`}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-6 flex gap-4 hover:border-[rgba(0,240,255,0.4)] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[rgba(0,240,255,0.2)] to-[rgba(123,47,255,0.2)] flex items-center justify-center flex-shrink-0 border border-[rgba(0,240,255,0.2)]">
                <FaPhone className="text-[#00F0FF]" />
              </div>
              <div>
                <p
                  className="text-white font-semibold mb-1 group-hover:text-[#00F0FF] transition-colors"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Teléfono
                </p>
                <p
                  className="text-[#8892B0] text-sm"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {siteConfig.business.whatsappClean}
                </p>
              </div>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card p-6 flex gap-4 hover:border-[rgba(37,211,102,0.5)] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[rgba(37,211,102,0.15)] flex items-center justify-center flex-shrink-0 border border-[rgba(37,211,102,0.3)]">
                <FaWhatsapp className="text-[#25D366]" />
              </div>
              <div>
                <p
                  className="text-white font-semibold mb-1 group-hover:text-[#25D366] transition-colors"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  WhatsApp
                </p>
                <p
                  className="text-[#8892B0] text-sm"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  Escríbenos para cotizar
                </p>
              </div>
            </motion.a>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[rgba(0,240,255,0.2)] to-[rgba(123,47,255,0.2)] flex items-center justify-center flex-shrink-0 border border-[rgba(0,240,255,0.2)]">
                  <FaClock className="text-[#00F0FF]" />
                </div>
                <p
                  className="text-white font-semibold"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Horario de Atención
                </p>
              </div>
              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div key={i} className="flex justify-between">
                    <span
                      className="text-[#8892B0] text-sm"
                      style={{ fontFamily: 'Sora, sans-serif' }}
                    >
                      {h.day}
                    </span>
                    <span
                      className="text-[#E8EAF6] text-sm font-medium"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-card overflow-hidden h-[400px] lg:h-[480px]">
              <img
                src="/maps_photo.jpg"
                alt="Ubicación Acarreos Urbanos — Plaza Carolina, Panamá"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <div className="mt-4 text-center">
              <a
                href="https://maps.app.goo.gl/acarreos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00F0FF] text-sm hover:text-[#4DF5FF] transition-colors underline underline-offset-2"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                Ver en Google Maps →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
