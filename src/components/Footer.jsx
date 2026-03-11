import { motion } from 'framer-motion'
import { FaTruck, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Preguntas frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0A0E1A 0%, #060810 100%)' }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaTruck className="text-[#00F0FF] text-2xl" />
              <span
                className="text-xl font-bold"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <span className="text-white">Acarreos</span>
                <span className="text-[#00F0FF]"> Urbanos</span>
              </span>
            </div>
            <p
              className="text-[#8892B0] text-sm leading-relaxed mb-6"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Servicio profesional de mudanzas en Ciudad de Panamá. Rápidos, puntuales y con
              trato personalizado.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[rgba(37,211,102,0.15)] border border-[rgba(37,211,102,0.3)] flex items-center justify-center hover:bg-[rgba(37,211,102,0.3)] transition-colors"
              >
                <FaWhatsapp className="text-[#25D366]" />
              </a>
              <a
                href="tel:64339295"
                className="w-10 h-10 rounded-full bg-[rgba(0,240,255,0.1)] border border-[rgba(0,240,255,0.2)] flex items-center justify-center hover:bg-[rgba(0,240,255,0.2)] transition-colors"
              >
                <FaPhone className="text-[#00F0FF] text-sm" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-white font-semibold mb-5"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Navegación
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#8892B0] hover:text-[#00F0FF] text-sm transition-colors duration-200"
                    style={{ fontFamily: 'Sora, sans-serif' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold mb-5"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#00F0FF] mt-1 flex-shrink-0 text-sm" />
                <p
                  className="text-[#8892B0] text-sm"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {siteConfig.business.address}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-[#00F0FF] flex-shrink-0 text-sm" />
                <a
                  href="tel:64339295"
                  className="text-[#8892B0] hover:text-[#00F0FF] text-sm transition-colors"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {siteConfig.business.whatsappClean}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-[#25D366] flex-shrink-0 text-sm" />
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8892B0] hover:text-[#25D366] text-sm transition-colors"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  ¡Escríbenos por WhatsApp!
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#8892B0] text-xs text-center sm:text-left"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            © {new Date().getFullYear()} Acarreos Urbanos. Todos los derechos reservados.
          </p>
          <p
            className="text-[#8892B0] text-xs flex items-center gap-1"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Desarrollado con <FaHeart className="text-[#FF4F7B] text-xs" /> por{' '}
            <a
              href={siteConfig.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00F0FF] hover:text-[#4DF5FF] transition-colors ml-0.5"
            >
              {siteConfig.developer}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
