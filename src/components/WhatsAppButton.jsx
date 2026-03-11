import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 4000)
    const hideTooltip = setTimeout(() => setShowTooltip(false), 8000)
    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
      clearTimeout(hideTooltip)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card px-4 py-3 flex items-center gap-2 shadow-xl max-w-[220px]"
              >
                <button
                  onClick={() => setShowTooltip(false)}
                  className="text-[#8892B0] hover:text-white transition-colors flex-shrink-0"
                >
                  <FaTimes size={12} />
                </button>
                <p
                  className="text-white text-sm font-medium"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  ¿Necesitas una mudanza? ¡Escríbenos!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl shadow-[rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-200"
          >
            <FaWhatsapp size={32} className="text-white" />
            {/* Ping effect */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
