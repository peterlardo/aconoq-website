import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react'

const contactInfo = [
  { icon: Phone, label: 'Téléphone', value: '+1 212 946 2700' },
  { icon: Mail, label: 'Email', value: 'contact@aconoq.cg' },
  { icon: MapPin, label: 'Adresse', value: 'République du Congo' },
  { icon: Clock, label: 'Horaires', value: 'Lun - Ven: 9:00 - 18:00' },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-500 font-semibold text-sm tracking-widest uppercase">Contact</span>
          <h2 className="section-title mt-3 mb-4">Contactez-nous</h2>
          <p className="section-subtitle">
            Une question, une demande de certification ou d&apos;information ? N&apos;hésitez pas à nous contacter.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <info.icon className="w-5 h-5 text-accent-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">{info.label}</p>
                    <p className="font-medium text-primary-500">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary-50 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-6 h-6 text-accent-500" />
                <h3 className="text-lg font-bold text-primary-500">Suivez-nous</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Restez informé de nos actualités et événements en vous abonnant à notre newsletter.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
                <button className="btn-primary">
                  <Send size={18} />
                </button>
              </div>
              <label className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                <input type="checkbox" className="rounded" />
                J&apos;accepte la politique de confidentialité
              </label>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card"
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 className="text-xl font-bold text-primary-500 mb-6">Envoyez-nous un message</h3>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
                <input
                  type="email"
                  placeholder="Votre email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
              </div>
              <input
                type="text"
                placeholder="Sujet"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
              <textarea
                rows={5}
                placeholder="Votre message"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none"
              />
              <button type="submit" className="btn-primary w-full justify-center">
                <Send size={18} />
                Envoyer le message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
