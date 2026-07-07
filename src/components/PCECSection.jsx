import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShieldCheck, FileText, AlertTriangle, Truck, Building2, Globe, Search, Route, Factory, Users } from 'lucide-react'

const pcecRoutes = [
  {
    icon: Route,
    title: 'Route A',
    subtitle: 'Importations peu fréquentes',
    desc: 'Évaluation basée sur le contrôle documentaire et l\'inspection physique systématique, visant des exportateurs peu fréquents.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Search,
    title: 'Route B',
    subtitle: 'Importations enregistrées',
    desc: 'Évaluation basée sur le contrôle documentaire et l\'inspection physique inopinée, ciblant les exportateurs fréquents.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Factory,
    title: 'Route C',
    subtitle: 'Produits sous licence',
    desc: 'Évaluation basée sur l\'audit d\'usine, le contrôle documentaire et l\'inspection physique inopinée. Pour fabricants, distributeurs et propriétaires de marques.',
    color: 'from-purple-500 to-pink-500',
  },
]

const benefits = [
  { icon: ShieldCheck, text: 'Prévenir les importations de produits non conformes' },
  { icon: AlertTriangle, text: 'Prévenir l\'importation des produits contrefaits' },
  { icon: Users, text: 'Protéger la santé et la sécurité des consommateurs' },
  { icon: Globe, text: 'Éviter que le marché congolais ne devienne un dépotoir' },
]

const administrations = [
  { icon: Building2, name: 'ACONOQ' },
  { icon: Building2, name: 'Le Commerce' },
  { icon: Building2, name: 'GUOT' },
  { icon: Building2, name: 'La Douane' },
]

const exclusions = [
  'Or et métaux précieux', 'Pierres précieuses', 'Objets d\'art',
  'Animaux vivants', 'Pétrole brut', 'Effets personnels usagés',
  'Dons humanitaires', 'Importations &lt; 1M FCFA',
  'Produits du cru / artisanat traditionnel',
  'Fournitures diplomatiques',
]

export default function PCECSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pcec" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">PCEC</span>
          <h2 className="section-title mt-3 mb-4">
            <Globe className="inline w-8 h-8 mr-2 text-accent-500" />
            Programme Congolais d&apos;Évaluation de la Conformité
          </h2>
          <p className="section-subtitle">
            Programme exportateur qui fixe les conditions d&apos;application et d&apos;entrée en vigueur 
            de l&apos;évaluation de la conformité avant embarquement des marchandises à destination du Congo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-8 md:p-12 text-white mb-12"
        >
          <p className="text-xl md:text-2xl font-display font-medium text-center leading-relaxed">
            &ldquo;Ce programme exige que toute marchandise à destination du Congo soit munie 
            d&rsquo;un Certificat de Conformité (CoC).&rdquo;
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {pcecRoutes.map((route, i) => (
            <motion.div
              key={route.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="card group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${route.color}`} />
              <div className="relative">
                <div className={`w-12 h-12 bg-gradient-to-br ${route.color} rounded-xl flex items-center justify-center mb-4`}>
                  <route.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary-500 mb-1">{route.title}</h3>
                <p className="text-sm text-accent-500 font-medium mb-3">{route.subtitle}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{route.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-primary-500 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-accent-500" />
              Enjeux majeurs du PCEC
            </h3>
            <div className="space-y-4">
              {benefits.map((b) => (
                <div key={b.text} className="flex items-start gap-3">
                  <b.icon className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                  <span className="text-gray-700">{b.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-primary-500 mb-6 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-accent-500" />
              Administrations impliquées
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {administrations.map((adm) => (
                <div key={adm.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <adm.icon className="w-5 h-5 text-primary-500" />
                  <span className="font-medium text-gray-700">{adm.name}</span>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold text-primary-500 mt-8 mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-accent-500" />
              Documents générés
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
                <FileText className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="font-medium text-gray-700">Certificat de conformité (CoC)</p>
                  <p className="text-sm text-gray-500">Processus de vérification concluant</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-medium text-gray-700">Rapport de non-conformité (RnC)</p>
                  <p className="text-sm text-gray-500">Processus de vérification non abouti</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gray-50 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-xl font-bold text-primary-500 mb-6 text-center">
            Produits exclus du PCEC
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {exclusions.map((item) => (
              <span key={item} className="px-4 py-2 bg-white rounded-lg text-sm text-gray-600 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
