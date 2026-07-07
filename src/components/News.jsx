import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, User, ArrowRight, FileText, Droplet, Shield, Wrench } from 'lucide-react'

const newsItems = [
  {
    title: 'Projet de mise en conformité ISO/IEC 17065:2012',
    excerpt: 'Projet de mise en conformité aux exigences de la norme ISO/IEC 17065:2012 en vue de l\'accréditation.',
    date: '30 juillet 2025',
    category: 'Évaluation de conformité',
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Certification X-Oil, Miel YA DIYI, KEBA NA GAZ',
    excerpt: 'Certification des huiles moteurs et lubrifiants X-Oil, du miel YA DIYI et du dispositif de sécurité et de contrôle de gaz domestique.',
    date: '30 juillet 2025',
    category: 'Certification',
    icon: Droplet,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Sensibilisation sur le PCEC',
    excerpt: 'Sensibilisation des acteurs socio-économiques sur le Programme Congolais d\'Évaluation de la Conformité (PCEC).',
    date: '30 juillet 2025',
    category: 'PCEC',
    icon: FileText,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Élaboration des Fiches Produits',
    excerpt: 'Élaboration des Fiches Produits – Paramètres pour l\'évaluation de la conformité des produits.',
    date: '30 juillet 2025',
    category: 'Normalisation',
    icon: Wrench,
    color: 'from-orange-500 to-red-500',
  },
]

export default function News() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="news" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Actualité</span>
          <h2 className="section-title mt-3 mb-4">Dernières actualités</h2>
          <p className="section-subtitle">
            Explorez nos articles pour des informations, réflexions et idées inspirantes sur les sujets qui vous concernent.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card group flex flex-col md:flex-row gap-6"
            >
              <div className={`w-full md:w-24 h-48 md:h-24 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
                <item.icon className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {item.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> admin</span>
                </div>
                <span className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-xs font-medium rounded-full mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-primary-500 mb-2 group-hover:text-accent-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.excerpt}</p>
                <a href="#" className="inline-flex items-center gap-1 text-accent-500 font-medium text-sm hover:gap-2 transition-all">
                  Lire plus <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <a href="#" className="btn-outline">
            Voir toutes les actualités <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
