import { motion } from 'framer-motion'
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Servicio rápido y puntual en toda la ciudad',
  'Trato personalizado de inicio a fin',
  'Sin contratiempos — tu tranquilidad es nuestra prioridad',
  'Equipo comprometido con el cuidado de tus pertenencias',
  'Cotizaciones claras, sin costos ocultos',
  'Disponibles para mudanzas residenciales y comerciales',
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="py-24 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1586769852044-692d6e3703f0?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.08)',
        }}
      />
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 70% 30%, rgba(0,240,255,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden h-80 lg:h-96">
              <img
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80"
                alt="Camión de mudanzas Acarreos Urbanos"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 glass-card p-5 shadow-xl"
            >
              <div
                className="text-3xl font-extrabold gradient-text"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                5.0★
              </div>
              <div
                className="text-[#8892B0] text-xs mt-1"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                Google Reviews
              </div>
            </motion.div>

            {/* Second accent image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -top-6 -left-4 lg:-left-8 w-36 h-36 rounded-xl overflow-hidden border-2 border-[rgba(0,240,255,0.2)] shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80"
                alt="Mudanza profesional"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right: Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Quiénes somos
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl lg:text-5xl font-extrabold text-white leading-tight mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Mudanzas hechas{' '}
              <span className="gradient-text">con precisión</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#8892B0] text-base lg:text-lg leading-relaxed mb-8"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Somos un equipo dedicado a hacer que cada mudanza sea una experiencia tranquila y
              sin complicaciones. Nuestros clientes nos califican con 5 estrellas porque cumplimos
              lo que prometemos: llegamos a tiempo, cuidamos tus cosas y terminamos el trabajo.
            </motion.p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="text-[#00F0FF] mt-0.5 flex-shrink-0" />
                  <span
                    className="text-[#E8EAF6] text-sm"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold transition-all duration-300 shadow-lg shadow-[rgba(37,211,102,0.25)] hover:scale-105"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <FaWhatsapp size={20} />
              Contáctanos ahora
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
