'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Users, Computer, UserCheck, Target, Lightbulb } from 'lucide-react';

export default function Methodes() {
  const methodes = [
    {
      icon: Gamepad2,
      title: 'Approche Interactive',
      description: 'Jeux éducatifs et exercices pratiques pour un apprentissage ludique et efficace',
      color: 'text-centre',
      bgColor: 'bg-centre/10',
    },
    {
      icon: Users,
      title: 'Cours Personnalisés',
      description: 'En groupe ou individuel selon vos besoins et préférences d\'apprentissage',
      color: 'text-mouad',
      bgColor: 'bg-mouad/10',
    },
    {
      icon: Computer,
      title: 'Outils Modernes',
      description: 'Supports numériques, tableaux interactifs et technologies éducatives avancées',
      color: 'text-prive',
      bgColor: 'bg-prive/10',
    },
    {
      icon: UserCheck,
      title: 'Suivi Personnalisé',
      description: 'Évaluation continue et adaptation des méthodes selon les progrès de chaque élève',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Target,
      title: 'Objectifs Clairs',
      description: 'Définition d\'objectifs précis et mesurables pour garantir la progression',
      color: 'text-centre',
      bgColor: 'bg-centre/10',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Pédagogique',
      description: 'Méthodes d\'enseignement innovantes adaptées aux différents styles d\'apprentissage',
      color: 'text-mouad',
      bgColor: 'bg-mouad/10',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Étudiante en Anglais',
      content: 'Grâce aux méthodes interactives du Centre Mouad Privé, j\'ai progressé rapidement en anglais. Les cours sont passionnants !',
      rating: 5,
    },
    {
      name: 'Ahmed K.',
      role: 'Parent d\'élève',
      content: 'Mon fils a retrouvé confiance en maths grâce au soutien scolaire. L\'équipe est vraiment compétente et à l\'écoute.',
      rating: 5,
    },
    {
      name: 'Fatima R.',
      role: 'Apprenante en Français',
      content: 'L\'approche personnalisée m\'a permis d\'apprendre le français à mon rythme. Je recommande vivement !',
      rating: 5,
    },
  ];

  return (
    <section id="methodes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Nos Méthodes & Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une approche pédagogique moderne et personnalisée pour garantir votre réussite
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-centre to-mouad rounded-full mx-auto mt-6"></div>
        </motion.div>

        {/* Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {methodes.map((methode, index) => (
            <motion.div
              key={methode.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white p-8 rounded-3xl shadow-xl card-hover border border-gray-100"
            >
              <div className={`${methode.bgColor} p-4 rounded-2xl w-fit mb-6`}>
                <methode.icon className={`w-8 h-8 ${methode.color}`} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">{methode.title}</h3>
              <p className="text-gray-600 leading-relaxed">{methode.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Ce Que Disent Nos Élèves
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 bg-gradient-to-r from-centre to-mouad rounded-full mr-1"></div>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <h4 className="font-bold text-primary">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-primary mb-4">
            Prêt à Commencer Votre Apprentissage ?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Rejoignez des centaines d'élèves qui ont déjà transformé leur parcours éducatif avec nos méthodes innovantes.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary text-lg px-8 py-4"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Nous Contacter
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}