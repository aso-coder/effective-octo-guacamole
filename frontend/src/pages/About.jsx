import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiHeart, FiTarget } from 'react-icons/fi';

export default function About() {
  const values = [
    {
      icon: <FiHeart size={32} />,
      title: 'Passion',
      description: 'L\'amour de l\'artisanat et du travail bien fait guide chacune de nos créations.'
    },
    {
      icon: <FiAward size={32} />,
      title: 'Qualité',
      description: 'Nous sélectionnons les meilleurs matériaux pour garantir l\'excellence de nos produits.'
    },
    {
      icon: <FiUsers size={32} />,
      title: 'Transmission',
      description: 'Former et partager notre savoir-faire est au cœur de notre mission.'
    },
    {
      icon: <FiTarget size={32} />,
      title: 'Innovation',
      description: 'Allier tradition et modernité pour créer des pièces uniques et contemporaines.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Produits vendus' },
    { number: '100+', label: 'Élèves formés' },
    { number: '5+', label: 'Années d\'expérience' },
    { number: '98%', label: 'Clients satisfaits' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="section-title">À Propos de Ceramio</h1>
          <p className="section-subtitle">
            Votre partenaire pour l'art de la céramique en Tunisie
          </p>
        </motion.div>

        {/* Notre Histoire */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-6xl font-bold text-white">C</span>
                </div>
                <p className="text-2xl font-display font-bold text-secondary-900">Ceramio</p>
                <p className="text-secondary-600">Depuis 2024</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-display font-bold text-secondary-900">
              Notre Histoire
            </h2>
            <p className="text-secondary-600 leading-relaxed">
              Ceramio est né d'une passion profonde pour l'artisanat de la céramique et le désir de préserver cet art ancestral tout en l'adaptant aux besoins modernes. Fondée en Tunisie, notre entreprise s'est donné pour mission de promouvoir l'excellence artisanale.
            </p>
            <p className="text-secondary-600 leading-relaxed">
              Chaque pièce que nous créons raconte une histoire, mêlant techniques traditionnelles et designs contemporains. Nos artisans expérimentés travaillent avec dévouement pour offrir des produits uniques qui embelliront votre quotidien.
            </p>
            <p className="text-secondary-600 leading-relaxed">
              Au-delà de la vente, nous croyons en la transmission du savoir. C'est pourquoi nous proposons des formations pour tous les niveaux, permettant à chacun de découvrir et maîtriser l'art de la céramique.
            </p>
          </motion.div>
        </div>

        {/* Nos Valeurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-secondary-900">
            Nos Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-secondary-900">{value.title}</h3>
                <p className="text-secondary-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-12 mb-20"
        >
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-white">
            Ceramio en Chiffres
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notre Équipe / Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl p-12 shadow-lg"
        >
          <h2 className="text-3xl font-display font-bold text-center mb-8 text-secondary-900">
            Notre Mission
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <p className="text-lg text-secondary-600 leading-relaxed">
              Chez Ceramio, notre mission est de rendre l'art de la céramique accessible à tous, tout en préservant l'authenticité et la qualité de nos créations artisanales.
            </p>
            <p className="text-lg text-secondary-600 leading-relaxed">
              Nous nous engageons à :
            </p>
            <ul className="text-left max-w-2xl mx-auto space-y-3">
              <li className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                <span className="text-secondary-600">Offrir des produits de qualité supérieure façonnés avec passion</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                <span className="text-secondary-600">Former la prochaine génération d'artisans céramistes</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                <span className="text-secondary-600">Promouvoir l'artisanat tunisien sur la scène locale et internationale</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                <span className="text-secondary-600">Innover tout en respectant les traditions ancestrales</span>
              </li>
            </ul>
            <div className="pt-8">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block btn-primary"
              >
                Contactez-nous
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
