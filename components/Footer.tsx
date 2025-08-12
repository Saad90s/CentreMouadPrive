'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: 'https://web.facebook.com/iqraa.centre.hammoumi', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/centre.mouad/?hl=fr', label: 'Instagram' },
    { icon: Youtube, href: 'https://www.youtube.com/@profmouad5962', label: 'YouTube' },
  ];

  const quickLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Formations', href: '#formations' },
    { label: 'Méthodes', href: '#methodes' },
    { label: 'Contact', href: '#contact' },
  ];

  const formations = [
    'Français', 'Anglais', 'Espagnol', 'Allemand',
    'Calcul Mental', 'Soutien Scolaire'
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="text-3xl font-bold">
              <span style={{ color: '#00A86B' }}>C</span>entre{' '}
              <span style={{ color: '#87CEEB' }}>M</span>ouad{' '}
              <span style={{ color: '#FF0000' }}>P</span>rivé
            </div>
            <p className="text-gray-300 leading-relaxed">
              Excellence en formation linguistique et soutien scolaire à Salé. 
              Nous accompagnons chaque élève vers la réussite académique et personnelle.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-6">Navigation Rapide</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.label}
                  whileHover={{ x: 5 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group"
                  >
                    <span className="w-2 h-2 bg-centre rounded-full group-hover:bg-mouad transition-colors"></span>
                    <span>{link.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Formations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-6">Nos Formations</h3>
            <ul className="space-y-3">
              {formations.map((formation, index) => (
                <motion.li 
                  key={formation}
                  whileHover={{ x: 5 }}
                >
                  <span className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group">
                    <span className="w-2 h-2 bg-mouad rounded-full group-hover:bg-prive transition-colors"></span>
                    <span>{formation}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-centre mt-1" />
                <div>
                  <p className="font-medium">Téléphone</p>
                  <p className="text-gray-300">+212 6 13 75 73 25</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={20} className="text-mouad mt-1" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-300">centre.mouad2018@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-prive mt-1" />
                <div>
                  <p className="font-medium">Adresses</p>
                  <p className="text-gray-300 text-sm">
                    Hay Karima, Salé<br />
                    Quartier Soupir, Salé
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-sm">
              © 2025 Centre Mouad Privé. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-2 text-gray-300 text-sm">
              <span>Fait avec</span>
              <Heart size={16} className="text-prive animate-pulse" />
              <span>à Salé, Maroc</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}