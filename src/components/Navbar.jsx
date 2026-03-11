import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaTruck } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0E1A]/95 backdrop-blur-xl border-b border-[rgba(0,240,255,0.1)] shadow-lg shadow-[rgba(0,240,255,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="relative">
              <FaTruck className="text-2xl text-[#00F0FF] group-hover:text-[#4DF5FF] transition-colors duration-300" />
              <div className="absolute inset-0 blur-sm bg-[#00F0FF]/30 group-hover:bg-[#00F0FF]/50 transition-all duration-300" />
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-white">Acarreos</span>
              <span className="text-[#00F0FF]"> Urbanos</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#8892B0] hover:text-[#00F0FF] text-sm font-medium transition-colors duration-300 relative group"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00F0FF] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-semibold border border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#0A0E1A] transition-all duration-300 neon-pulse"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Cotizar
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-[#00F0FF] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0F1629]/98 backdrop-blur-xl border-t border-[rgba(0,240,255,0.1)]"
          >
            <div className="px-4 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-[#E8EAF6] hover:text-[#00F0FF] font-medium transition-colors"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="text-center px-5 py-3 rounded-full font-semibold bg-[#00F0FF] text-[#0A0E1A] hover:bg-[#4DF5FF] transition-colors"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                ¡Cotizar Mudanza!
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
