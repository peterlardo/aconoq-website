import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { CheckCircle, Search, Beaker, BadgeCheck, Shield, Star, ArrowRight } from 'lucide-react'

const certTypes = [
  {
    title: 'Certification Produit',
    desc: 'Garantit la constance de la fabrication d\'un produit par rapport à des caractéristiques et des performances définies dans une norme.',
    icon: Beaker,
  },
  {
    title: 'Certification Personnel',
    desc: 'Atteste que le personnel employé par l\'entreprise a reçu la formation en adéquation avec sa fonction.',
    icon: BadgeCheck,
  },
  {
    title: 'Certification Service',
    desc: 'Garantit le respect d\'engagements qu\'une entreprise prend vis-à-vis de ses clients conformément à un référentiel.',
    icon: Star,
  },
]

export default function Conformite() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFaq, setActiveFaq] = useState(null)

  const faqs = [
    { q: "Qu'est-ce que l'évaluation de la conformité ?", a: "C'est une démonstration attestant que les exigences spécifiques à un produit, un service, un processus, un système, une personne ou un organisme sont respectées. Ces exigences sont spécifiées dans un référentiel (norme, réglementation technique, cahier des charges)." },
    { q: "Qu'est-ce que la marque NCGO ?", a: "La marque NCGO est une marque nationale obligatoire de certification délivrée par l'ACONOQ. Elle atteste qu'un produit a été évalué et certifié conforme aux normes congolaises le concernant." },
    { q: "Qui peut postuler à la marque NCGO ?", a: "La marque NCGO est accessible à tout producteur qui désire bénéficier du droit d'usage de la marque, peut mettre sur le marché un produit dont les caractéristiques répondent aux exigences des normes correspondantes, et peut démontrer qu'il le fabrique en y exerçant les contrôles prévus." },
    { q: "Quels sont les avantages de la marque NCGO ?", a: "Mieux vendre (avantage commercial), mieux acheter (garanties pour le consommateur), mieux réglementer (éviter les contrôles répétitifs et assurer l'harmonie entre pratiques commerciales et contraintes réglementaires)." },
  ]

  return (
    <section id="conformite" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Évaluation de la conformité</span>
          <h2 className="section-title mt-3 mb-4">
            <Shield className="inline w-8 h-8 mr-2 text-accent-500" />
            Certification & Marquage NCGO
          </h2>
          <p className="section-subtitle">
            L&apos;évaluation de la conformité est une démonstration attestant que les exigences spécifiques 
            à un produit, service ou processus sont respectées.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Search, title: 'Inspection', desc: 'Examen usuel d\'un produit pour s\'assurer qu\'il répond à des critères spécifiques.' },
            { icon: Beaker, title: 'Essai (Analyse)', desc: 'Détermination, réalisée en laboratoire, d\'une ou plusieurs caractéristiques d\'un objet ou produit.' },
            { icon: BadgeCheck, title: 'Certification', desc: 'Procédure par laquelle un organisme agréé garantit qu\'un produit, service ou système répond aux exigences d\'une norme.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="card text-center"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-primary-500 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid lg:grid-cols-3 gap-6 mb-12"
        >
          {certTypes.map((ct, i) => (
            <div key={ct.title} className="card border-l-4 border-l-accent-500">
              <ct.icon className="w-8 h-8 text-accent-500 mb-3" />
              <h3 className="text-lg font-bold text-primary-500 mb-2">{ct.title}</h3>
              <p className="text-gray-600 text-sm">{ct.desc}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-primary-500 rounded-3xl p-8 md:p-12 text-white mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">Marque nationale de conformité NCGO</h3>
              <p className="text-white/80 mb-4">
                Le sigle « NCGO » signifie Conformité aux Normes Congolaises. C&apos;est la seule marque 
                qui certifie de la Conformité des produits, procédés ou services en République du Congo.
              </p>
              <ul className="space-y-2">
                {[
                  'Mieux vendre : avantage commercial',
                  'Mieux acheter : garanties pour le consommateur',
                  'Mieux réglementer : harmonie pratiques/réglementation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-white/80">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border-2 border-gold-400/50">
                <div className="text-center">
                  <div className="text-5xl font-display font-bold text-gold-400">NCGO</div>
                  <div className="text-xs text-white/60 mt-2">Conformité aux Normes Congolaises</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-display font-bold text-primary-500 mb-6 text-center">Questions fréquentes</h3>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="card !p-0 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === faq.q ? null : faq.q)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-primary-500">{faq.q}</span>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${activeFaq === faq.q ? 'rotate-90' : ''}`} />
                </button>
                {activeFaq === faq.q && (
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
