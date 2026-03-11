import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import siteConfig from '../siteConfig'

function AnimatedNumber({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!inView) return
    const num = parseFloat(value)
    const isDecimal = value.includes('.')
    if (isNaN(num)) {
      setDisplay(value)
      return
    }
    const duration = 1500
    const steps = 40
    const increment = num / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) {
        setDisplay(isDecimal ? num.toFixed(1) : String(Math.round(num)))
        clearInterval(timer)
      } else {
        setDisplay(isDecimal ? current.toFixed(1) : String(Math.round(current)))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  )
}

export default function TrustBar() {
  return (
    <section className="relative py-16 overflow-hidden" id="stats">
      {/* Background gradient strip */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(123,47,255,0.08) 0%, rgba(0,240,255,0.05) 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7B2FFF]/30 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center group hover:border-[rgba(0,240,255,0.5)] transition-all duration-300"
            >
              <div
                className="text-3xl lg:text-4xl font-extrabold gradient-text mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p
                className="text-[#8892B0] text-xs lg:text-sm leading-snug"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
