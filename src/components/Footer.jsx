import { Shield } from 'lucide-react'

const footerLinks = {
  'Normalisation': [
    'Zoom sur la normalisation',
    'Activités de la direction',
    'Processus d\'élaboration',
    'Comités techniques',
    'Normes obligatoires',
  ],
  'Métrologie': [
    'Zoom sur la métrologie',
    'Métrologie scientifique',
    'Métrologie industrielle',
    'Métrologie légale',
    'Activités réalisées',
  ],
  'Qualité': [
    'Promotion de la qualité',
    'Audit',
    'Certification',
    'Labelisation',
    'Formations',
  ],
}

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold-400 rounded-lg flex items-center justify-center">
                <span className="text-primary-900 font-bold text-xl">A</span>
              </div>
              <span className="font-bold text-xl">ACONOQ</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              L&apos;Agence congolaise de normalisation et de la qualité est un établissement public 
              à caractère administratif, dotée de la personnalité morale et de l&apos;autonomie financière.
            </p>
            <div className="flex gap-3">
              <span className="px-3 py-1.5 bg-white/10 rounded-lg text-xs text-white/70">NORMALISATION</span>
              <span className="px-3 py-1.5 bg-white/10 rounded-lg text-xs text-white/70">QUALITÉ</span>
              <span className="px-3 py-1.5 bg-white/10 rounded-lg text-xs text-white/70">PCEC</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} ACONOQ. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
