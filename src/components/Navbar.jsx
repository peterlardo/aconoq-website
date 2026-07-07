import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Phone, Mail, Clock } from 'lucide-react'

const navItems = [
  {
    label: 'ACONOQ',
    href: '#about',
    children: [
      { label: 'Mot du Directeur Général', href: '#about' },
      { label: 'À propos', href: '#about' },
      { label: 'Organigramme', href: '#' },
      { label: 'Cadre réglementaire', href: '#' },
    ],
  },
  {
    label: 'Normalisation',
    href: '#normalisation',
    children: [
      { label: 'Zoom sur la normalisation', href: '#normalisation' },
      { label: 'Activités de la direction', href: '#normalisation' },
      { label: 'Processus d\'élaboration', href: '#normalisation' },
      { label: 'Comités techniques', href: '#normalisation' },
    ],
  },
  {
    label: 'Métrologie',
    href: '#metrologie',
    children: [
      { label: 'Zoom sur la métrologie', href: '#metrologie' },
      { label: 'Activités', href: '#metrologie' },
    ],
  },
  {
    label: 'Promotion Qualité',
    href: '#services',
    children: [
      { label: 'Audit', href: '#services' },
      { label: 'Certification', href: '#services' },
      { label: 'Labelisation', href: '#services' },
      { label: 'Formations', href: '#services' },
    ],
  },
  {
    label: 'Éval. Conformité',
    href: '#conformite',
    children: [
      { label: 'Processus de certification', href: '#conformite' },
      { label: 'Marque NCGO', href: '#conformite' },
      { label: 'Labelisation', href: '#conformite' },
    ],
  },
  {
    label: 'PCEC',
    href: '#pcec',
    children: [
      { label: 'Zoom sur le PCEC', href: '#pcec' },
      { label: 'Produits concernés', href: '#pcec' },
      { label: 'Documents', href: '#pcec' },
    ],
  },
  {
    label: 'Actualité',
    href: '#news',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-lg' : 'bg-transparent'
    }`}>
      <div className="hidden lg:block bg-primary-500 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-end gap-6">
          <span className="flex items-center gap-1.5"><Phone size={14} /> +1 212 946 2700</span>
          <span className="flex items-center gap-1.5"><Mail size={14} /> contact@aconoq.cg</span>
          <span className="flex items-center gap-1.5"><Clock size={14} /> Lun - Ven: 9:00 - 18:00</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-gold-400 font-bold text-xl">A</span>
            </div>
            <span className={`font-bold text-xl ${scrolled ? 'text-primary-500' : 'text-white'}`}>
              ACONOQ
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${
                    scrolled
                      ? 'text-gray-700 hover:text-primary-500 hover:bg-primary-50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} />}
                </a>
                {item.children && openDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2"
                  >
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-500 transition-colors"
                      >
                        {child.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`xl:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-primary-500' : 'text-white'
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg font-medium"
                  >
                    {item.label}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
