import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function FAQItem({ item, index, open, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`glass-card overflow-hidden transition-all duration-300 ${
        open ? 'border-[rgba(0,240,255,0.4)]' : 'hover:border-[rgba(0,240,255,0.25)]'
      }`}
    >
      <button
        className="w-full flex items-center justify-between p-6 text-left gap-4"
        onClick={onToggle}
      >
        <span
          className={`font-semibold text-base transition-colors duration-300 ${
            open ? 'text-[#00F0FF]' : 'text-white'
          }`}
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 transition-colors duration-300 ${
            open ? 'text-[#00F0FF]' : 'text-[#8892B0]'
          }`}
        >
          <FaChevronDown />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="px-6 pb-6 text-[#8892B0] text-sm leading-relaxed border-t border-[rgba(255,255,255,0.06)] pt-4"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-24 relative">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #0A0E1A 0%, #0F1629 50%, #0A0E1A 100%)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Preguntas frecuentes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl lg:text-5xl font-extrabold text-white"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Todo lo que necesitas{' '}
            <span className="gradient-text">saber</span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {siteConfig.faq.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
