import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Ruler, FlaskConical, Scale, Shield, Factory, TrendingUp } from 'lucide-react'

const branches = [
  {
    icon: FlaskConical,
    title: 'Métrologie scientifique',
    color: 'from-blue-500 to-blue-600',
    items: [
      'Définition des unités de mesure et leur matérialisation',
      'Développement et maintien des étalons de mesure',
      'Instruments et techniques de mesure au plus haut niveau',
    ],
  },
  {
    icon: Factory,
    title: 'Métrologie industrielle',
    color: 'from-emerald-500 to-emerald-600',
    items: [
      'Application de la science de mesure à la fabrication',
      'Étalonnage des instruments de mesure',
      'Contrôle de la qualité de mesure',
      'Maîtrise des caractéristiques des instruments et produits',
    ],
  },
  {
    icon: Scale,
    title: 'Métrologie légale',
    color: 'from-purple-500 to-purple-600',
    items: [
      'Protection des consommateurs et de l\'environnement',
      'Exigences réglementaires sur les mesures',
      'Équité dans les transactions commerciales',
      'Sécurité des consommateurs dans leurs achats',
    ],
  },
]

const benefits = [
  { icon: Shield, text: 'Maîtriser la conformité des produits' },
  { icon: TrendingUp, text: 'Garantir la meilleure rentabilité' },
  { icon: Shield, text: 'Augmenter la satisfaction du client' },
]

export default function Metrologie() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="metrologie" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Métrologie</span>
          <h2 className="section-title mt-3 mb-4">
            <Ruler className="inline w-8 h-8 mr-2 text-accent-500" />
            La science des mesurages
          </h2>
          <p className="section-subtitle">
            La métrologie est la science des mesurages et ses applications. Elle comprend tous les aspects 
            théoriques et pratiques des mesurages.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-primary-500 rounded-3xl p-8 md:p-12 mb-12 text-white"
        >
          <p className="text-xl md:text-2xl font-display font-medium text-center leading-relaxed">
            &ldquo;La métrologie rassemble l&rsquo;ensemble des techniques permettant de réaliser des mesures, 
            de les interpréter et d&rsquo;assurer leur fiabilité.&rdquo;
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="card group"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${branch.color} rounded-xl flex items-center justify-center mb-5`}>
                <branch.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-primary-500 mb-4">{branch.title}</h3>
              <ul className="space-y-2.5">
                {branch.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gray-50 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-display font-bold text-primary-500 mb-6 text-center">
            Avantages de la maîtrise de la mesure
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {benefits.map((b) => (
              <div key={b.text} className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-sm">
                <b.icon className="w-6 h-6 text-emerald-500" />
                <span className="font-medium text-gray-700">{b.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
