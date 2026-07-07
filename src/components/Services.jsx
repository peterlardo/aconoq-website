import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FileCheck, Scale, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: FileCheck,
    title: 'Audit',
    description: 'Nous réalisons des audits complets pour évaluer la conformité de vos processus et systèmes aux normes en vigueur.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Scale,
    title: 'Certification',
    description: 'Certification de produits, de services et de personnel selon les normes nationales et internationales.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: ShieldCheck,
    title: 'Labelisation',
    description: 'Attribution de labels de qualité pour valoriser vos produits et services sur le marché congolais et international.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: GraduationCap,
    title: 'Formations',
    description: 'Programmes de formation en normalisation, métrologie, qualité et évaluation de la conformité.',
    color: 'from-orange-500 to-red-500',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Nos Services</span>
          <h2 className="section-title mt-3 mb-4">Présentation des services</h2>
          <p className="section-subtitle">
            Des solutions complètes pour garantir la qualité et la conformité de vos produits et services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative card overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-xl font-bold text-primary-500 mb-3 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4 group-hover:text-white/80 transition-colors">{service.description}</p>
                <a href="#contact" className="inline-flex items-center gap-1 text-accent-500 font-medium text-sm group-hover:text-white transition-colors">
                  En savoir plus <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
