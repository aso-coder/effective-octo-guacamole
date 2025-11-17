import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { formations } from '@/data/mock';

export default function FormationDetail() {
  const { slug } = useParams();
  const formation = formations.find((f) => f.slug === slug);

  if (!formation) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="section-title mb-2">Formation introuvable</h1>
          <Link to="/formations" className="btn-primary">Retour aux formations</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
<div className="h-80 rounded-2xl overflow-hidden bg-primary-100 flex items-center justify-center">
              {formation.image ? (
<img src={formation.image} alt={formation.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-7xl font-display text-white/40">{formation.title.charAt(0)}</span>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">{formation.title}</h1>
            <p className="text-secondary-700 mb-4">{formation.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-6 text-secondary-700">
              <div className="bg-gray-50 rounded-lg p-3">Durée: {formation.duration}</div>
              <div className="bg-gray-50 rounded-lg p-3">Format: {formation.format}</div>
              <div className="bg-gray-50 rounded-lg p-3">Max: {formation.maxParticipants}</div>
              <div className="bg-gray-50 rounded-lg p-3">Débute: {new Date(formation.startDate).toLocaleDateString('fr-FR')}</div>
            </div>

            <h3 className="text-xl font-semibold mb-3">Programme</h3>
            <ul className="space-y-2 mb-6 text-secondary-700">
              {formation.agenda?.map((step, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between mt-6">
              <span className="text-3xl font-bold text-primary-700">{formation.price} DT</span>
              <a href="/contact" className="btn-primary">S'inscrire</a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
