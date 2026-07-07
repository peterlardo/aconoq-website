import { motion } from 'framer-motion'
import { ArrowRight, Shield, Award, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6"
            >
              <Shield size={16} />
              <span>Agence officielle de la République du Congo</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              La mesure précise,<br />
              <span className="text-gold-400">garantit votre réussite</span>
            </h1>

            <p className="text-lg text-white/80 max-w-xl mb-8 leading-relaxed">
              L'Agence congolaise de normalisation et de la qualité assure les travaux de normalisation, 
              de métrologie, de certification et de promotion de la qualité dans tous les secteurs d'activités économiques.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#about" className="btn-primary bg-gold-400 hover:bg-gold-500 text-primary-900">
                En savoir plus <ArrowRight size={18} />
              </a>
              <a href="#services" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-primary-500">
                Nos services
              </a>
            </div>

            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/70">
                <Award size={20} className="text-gold-400" />
                <span className="text-sm">Normes certifiées</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <TrendingUp size={20} className="text-gold-400" />
                <span className="text-sm">Qualité garantie</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full border-2 border-white/20 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full border-2 border-white/30 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-8xl font-display font-bold text-white">A</span>
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-accent-500 rounded-xl flex items-center justify-center shadow-lg"
              >
                <Shield size={32} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
