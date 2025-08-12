'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Contact() {
  const centres = [
    {
      name: 'Centre Hay Karima',
      address: 'Hay Karima, Salé, Maroc',
      mapUrl: 'https://maps.google.com/?q=Hay+Karima+Salé+Maroc',
      icon: '🏫',
    },
    {
      name: 'Centre Quartier Soupir',
      address: 'Quartier Soupir, Salé, Maroc',
      mapUrl: 'https://maps.google.com/?q=Quartier+Soupir+Salé+Maroc',
      icon: '🎓',
    },
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/centre.mouad/?hl=fr',
      icon: Instagram,
      color: 'from-pink-500 to-purple-600',
    },
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/iqraa.centre.hammoumi',
      icon: Facebook,
      color: 'from-blue-600 to-blue-700',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@profmouad5962',
      icon: Youtube,
      color: 'from-red-500 to-red-600',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary/5 via-centre/5 to-mouad/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Contactez-Nous
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Retrouvez-nous sur nos différents centres à Salé et suivez-nous sur les réseaux sociaux !
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-centre to-mouad rounded-full mx-auto mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-primary mb-6">Informations de Contact</h3>
              
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div className="bg-gradient-to-r from-centre to-mouad p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Téléphone</p>
                    <p className="text-primary font-bold">+212 6 13 75 73 25</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div className="bg-gradient-to-r from-mouad to-prive p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Email</p>
                    <p className="text-primary font-bold">centre.mouad2018@gmail.com</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div className="bg-gradient-to-r from-prive to-primary p-3 rounded-xl">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Horaires</p>
                    <p className="text-primary font-bold">Lun-Sam: 8h-20h</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Centres */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Nos Centres</h3>
              {centres.map((centre, index) => (
                <motion.div
                  key={centre.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{centre.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-primary text-lg">{centre.name}</h4>
                      <p className="text-gray-600 mb-3">{centre.address}</p>
                      <motion.a
                        href={centre.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center space-x-2 text-centre hover:text-mouad transition-colors"
                      >
                        <MapPin size={16} />
                        <span className="font-medium">Voir sur Google Maps</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Suivez-nous</h3>
            
            <p className="text-gray-600 mb-8">
              Restez connectés avec nous sur nos réseaux sociaux pour découvrir nos actualités, 
              témoignages d'élèves et conseils pédagogiques.
            </p>
            
            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 group"
                >
                  <div className={`bg-gradient-to-r ${social.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                    <social.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary group-hover:text-centre transition-colors">
                      {social.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Suivez-nous sur {social.name}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-centre/10 to-mouad/10 rounded-xl">
              <h4 className="font-bold text-primary mb-2">Contactez-nous directement</h4>
              <p className="text-gray-600 text-sm mb-3">
                Pour toute inscription ou information, appelez-nous :
              </p>
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-centre" />
                <span className="font-bold text-primary">+212 6 13 75 73 25</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}