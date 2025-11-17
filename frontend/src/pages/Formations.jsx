import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCalendar, FiClock, FiUsers, FiArrowRight } from 'react-icons/fi';
import { formations } from '@/data/mock';

export default function Formations() {

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-title">Nos Formations</h1>
          <p className="section-subtitle">
            Apprenez l'art de l'argile avec nos formations professionnelles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="card"
            >
<div className="h-48 relative overflow-hidden rounded-t-xl">
                {formation.image ? (
<img src={formation.image} alt={formation.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary-200 to-primary-400" />
                )}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-primary-700 rounded-full text-sm font-medium">
                    {formation.format}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-display font-semibold mb-4">
                  {formation.title}
                </h3>

                <div className="space-y-2 mb-6 text-secondary-600">
                  <div className="flex items-center space-x-2">
                    <FiClock size={18} className="text-primary-600" />
                    <span>{formation.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiUsers size={18} className="text-primary-600" />
                    <span>Max {formation.maxParticipants} participants</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiCalendar size={18} className="text-primary-600" />
                    <span>Débute le {new Date(formation.startDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-3xl font-bold text-primary-700">
                    {formation.price} DT
                  </span>
                  <Link to={`/formations/${formation.slug}`}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary inline-flex items-center space-x-2"
                    >
                      <span>En savoir plus</span>
                      <FiArrowRight />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
