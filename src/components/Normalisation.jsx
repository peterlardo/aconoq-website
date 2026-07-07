import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { BookOpen, FileText, ListChecks, GitBranch, CheckCircle, ChevronRight } from 'lucide-react'

const normTypes = [
  { title: 'Normes fondamentales', desc: 'Terminologie, métrologie, conventions, signes et symboles.' },
  { title: 'Normes de spécification', desc: 'Caractéristiques des produits/services et seuils de performance.' },
  { title: 'Normes de méthode d\'essai', desc: 'Mesure des caractéristiques et performances des produits.' },
  { title: 'Normes d\'organisation', desc: 'Description et modélisation des fonctions de l\'entreprise.' },
]

const principles = [
  'Indépendance', 'Ouverture', 'Transparence', 'Impartialité',
  'Concertation', 'Consensus', 'Pertinence', 'Cohérence', 'Efficacité', 'Travail en réseau',
]

export default function Normalisation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    {
      id: 'overview',
      label: 'Aperçu',
      content: (
        <div className="space-y-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            La normalisation est une activité d&apos;intérêt général qui vise à fournir, de façon consensuelle, 
            des documents de référence portant sur des lignes directrices, des règles, des méthodes, 
            des prescriptions techniques ou qualitatives relatives à des produits, des méthodes, des services ou pratiques.
          </p>
          <p className="text-gray-600">
            Elle vise à appuyer le développement économique et l&apos;innovation tout en prenant en compte 
            les Objectifs de Développement Durables.
          </p>
        </div>
      ),
    },
    {
      id: 'types',
      label: 'Types de normes',
      content: (
        <div className="grid sm:grid-cols-2 gap-4">
          {normTypes.map((t) => (
            <div key={t.title} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
              <FileText className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
              <div>
                <h4 className="font-semibold text-primary-500 mb-1">{t.title}</h4>
                <p className="text-sm text-gray-600">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'principles',
      label: 'Principes',
      content: (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {principles.map((p) => (
            <div key={p} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="text-sm font-medium text-gray-700">{p}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'activities',
      label: 'Activités',
      content: (
        <ul className="space-y-3">
          {[
            'Contribuer à la formulation de la politique nationale de normalisation',
            'Recenser les besoins nationaux en normes et établir les programmes annuels',
            'Centraliser et coordonner tous les travaux de normalisation sur le territoire national',
            'Gérer le répertoire national des normes',
            'Veiller à l\'application des normes dans tous les secteurs d\'activités',
            'Promouvoir la coopération avec les organismes internationaux et régionaux',
          ].map((act, i) => (
            <li key={i} className="flex items-start gap-3">
              <ChevronRight className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
              <span className="text-gray-700">{act}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ]

  return (
    <section id="normalisation" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Normalisation</span>
          <h2 className="section-title mt-3 mb-4">
            <BookOpen className="inline w-8 h-8 mr-2 text-accent-500" />
            Zoom sur la normalisation
          </h2>
          <p className="section-subtitle">
            La normalisation est une activité d&apos;intérêt général qui fournit des documents de référence 
            pour le développement économique et l&apos;innovation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card"
        >
          <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-gray-100">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === i
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {tabs[activeTab].content}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
