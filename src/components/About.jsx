import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Eye, Heart, Shield } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Notre Mission',
    description: 'Assurer les travaux de normalisation, de métrologie, de certification et de la promotion de la qualité dans tous les secteurs d\'activités économiques.',
  },
  {
    icon: Eye,
    title: 'Notre Vision',
    description: 'Devenir une référence régionale en matière de normalisation et de qualité, contribuant au développement économique durable du Congo.',
  },
  {
    icon: Heart,
    title: 'Nos Valeurs',
    description: 'Indépendance, impartialité, transparence, concertation et excellence dans tous nos engagements.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-gray-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Qui sommes-nous ?</span>
          <h2 className="section-title mt-3 mb-4">À propos de l&apos;ACONOQ</h2>
          <p className="section-subtitle">
            L&apos;Agence congolaise de normalisation et de la qualité est un établissement public à caractère administratif, 
            dotée de la personnalité morale et de l&apos;autonomie financière.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="card group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-500 transition-colors duration-300">
                <item.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-primary-500 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative bg-primary-500 rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 to-transparent" />
          <div className="relative px-8 py-12 md:px-16 md:py-16 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <Shield className="w-12 h-12 text-gold-400 mb-4" />
              <h3 className="text-2xl font-display font-bold text-white mb-3">
                Conformité sans frontières avec le PCEC
              </h3>
              <p className="text-white/80 leading-relaxed">
                Le Programme Congolais d&apos;Évaluation de la Conformité (PCEC) est un programme exportateur 
                qui fixe les conditions d&apos;application et d&apos;entrée en vigueur de l&apos;évaluation de la conformité 
                avant embarquement des produits à destination du Congo.
              </p>
            </div>
            <a href="#pcec" className="btn-primary bg-gold-400 text-primary-900 hover:bg-gold-500 shrink-0">
              En savoir plus
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
