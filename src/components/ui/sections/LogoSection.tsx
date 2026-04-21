'use client'
import { content } from '@/content/homepage/data'
import { motion } from 'motion/react'

const LogoSection = () => {
  const logos = content.logoSection.logos as any[]
  return (
    <section className={'py-12 md:py-16'}>
      <div className={'container'}>
        <div className={'w-full flex flex-col items-center gap-8'}>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.2 }}
            viewport={{ once: true }}
            className={'text-xs! max-lg:text-center'}>
            {content.logoSection.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.3 }}
            viewport={{ once: true }}
            className={'flex flex-wrap justify-center gap-10'}>
            {logos.map((logo, index) => (
              <a
                key={index}
                href={logo.href || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={'h-10 md:h-12 transition-opacity hover:opacity-70'}>
                {logo.src && (
                  <img src={logo.src} alt={logo.alt} className={'h-full w-auto object-contain'} />
                )}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default LogoSection
