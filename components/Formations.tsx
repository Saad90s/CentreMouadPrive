'use client';

import { motion } from 'framer-motion';
import { Languages, Calculator, GraduationCap, Users, Clock, Award, Book, Brain } from 'lucide-react';

export default function Formations() {
  const formations = [
    {
      category: 'Cours de Langues',
      icon: Languages,
      color: 'from-centre to-mouad',
      bgColor: 'bg-centre/10',
      courses: [
        { name: 'Français', level: 'Tous niveaux', duration: '2h/semaine', students: '80+' },
        { name: 'Anglais', level: 'Débutant à Avancé', duration: '2h/semaine', students: '120+' },
        { name: 'Espagnol', level: 'Tous niveaux', duration: '1.5h/semaine', students: '45+' },
        { name: 'Allemand', level: 'Débutant à Intermédiaire', duration: '1.5h/semaine', students: '25+' },
      ]
    },
    {
      category: 'Développement Intellectuel',
      icon: Brain,
      color: 'from-mouad to-prive',
      bgColor: 'bg-mouad/10',
      courses: [
        { name: 'Calcul Mental', level: '6-16 ans', duration: '1h/semaine', students: '60+' },
      ]
    },
    {
      category: 'Soutien Scolaire',
      icon: GraduationCap,
      color: 'from-prive to-primary',
      bgColor: 'bg-prive/10',
      courses: [
        { name: 'Primaire', level: 'CP à CM2', duration: '1.5h/semaine', students: '150+' },
        { name: 'Collège', level: '6ème à 3ème', duration: '2h/semaine', students: '100+' },
        { name: 'Lycée', level: '2nde à Terminale', duration: '2h/semaine', students: '80+' },
      ]
    }
  ];

  const features = [
    { icon: Users, title: 'Petits Groupes', desc: 'Maximum 8 élèves par classe' },
    { icon: Clock, title: 'Horaires Flexibles', desc: 'Cours du matin au soir' },
    { icon: Award, title: 'Formateurs Qualifiés', desc: 'Équipe expérimentée et diplômée' },
    { icon: Book, title: 'Méthodes Modernes', desc: 'Supports numériques et interactifs' },
  ];

  return (
    <section id="formations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Nos Formations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre large gamme de formations adaptées à tous les âges et tous les niveaux
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-centre to-mouad rounded-full mx-auto mt-6"></div>
        </motion.div>

        {/* Formation Cards */}
        <div className="space-y-12">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${formation.color} p-8`}>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-2xl">
                    <formation.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">{formation.category}</h3>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {formation.courses.map((course, courseIndex) => (
                    <motion.div
                      key={course.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index * 0.2) + (courseIndex * 0.1) }}
                      whileHover={{ scale: 1.05 }}
                      className={`${formation.bgColor} p-6 rounded-2xl hover:shadow-lg transition-all duration-300`}
                    >
                      <h4 className="text-xl font-bold text-primary mb-3">{course.name}</h4>
                      <div className="space-y-2 text-gray-600">
                        <p><span className="font-medium">Niveau:</span> {course.level}</p>
                        <p><span className="font-medium">Durée:</span> {course.duration}</p>
                        <p><span className="font-medium">Élèves:</span> {course.students}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Pourquoi Choisir Centre Mouad Privé ?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-2xl shadow-lg text-center card-hover"
              >
                <div className="bg-gradient-to-r from-centre to-mouad p-3 rounded-2xl w-fit mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-primary mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}