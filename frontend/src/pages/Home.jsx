import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getCatalogProducts } from '@/utils/catalog';
gsap.registerPlugin(ScrollTrigger);
import { FiArrowRight, FiBox, FiBookOpen, FiStar } from 'react-icons/fi';

export default function Home() {
  const heroRef = useRef(null);
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [productsRef, productsInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    // GSAP Hero Animation
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from('.hero-cta', {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        delay: 0.6,
        ease: 'back.out(1.7)',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Load top 3 (prefer featured products if any)
  useEffect(() => {
    getCatalogProducts().then((list) => {
      const featured = list.filter((p) => p.featured);
      const top = (featured.length ? featured : list).slice(0, 3);
      setTopProducts(top);
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const features = [
    {
      icon: <FiBox size={40} />,
      title: 'Produits Naturels',
      description: 'Argiles 100% naturelles et artisanales, issues de carrières françaises.',
    },
    {
      icon: <FiBookOpen size={40} />,
      title: 'Formations Qualifiantes',
      description: 'Apprenez l\'art de l\'argile avec des artisans passionnés et expérimentés.',
    },
    {
      icon: <FiStar size={40} />,
      title: 'Qualité Garantie',
      description: 'Tous nos produits sont testés et certifiés pour votre satisfaction.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-gray-50 to-blue-50 pt-20">
        {/* Background image (put your file at public/images/hero.jpg) */}
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 w-full h-full object-cover -z-10" />
        <div className="absolute inset-0 bg-white/75 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <h1 className="hero-title text-5xl md:text-7xl font-display font-bold text-secondary-900 mb-6">
            L'Art de la Céramique
            <br />
            <span className="text-primary-600">Sublimé</span>
          </h1>
          
          <p className="hero-subtitle text-xl md:text-2xl text-secondary-600 max-w-2xl mx-auto mb-10">
            Découvrez nos produits artisanaux et nos formations pour maîtriser la céramique
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/produits">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Découvrir nos produits</span>
                <FiArrowRight />
              </motion.button>
            </Link>
            
            <Link to="/formations">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline inline-flex items-center space-x-2"
              >
                <span>Voir les formations</span>
                <FiBookOpen />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-10 w-20 h-20 bg-primary-300/30 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-32 left-10 w-32 h-32 bg-accent-300/30 rounded-full blur-xl"
        />
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate={featuresInView ? 'visible' : 'hidden'}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="text-center p-8 rounded-xl bg-white hover:shadow-xl transition-shadow border border-gray-100"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 text-primary-700 rounded-full mb-6"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-display font-semibold text-secondary-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Preview */}
      <section ref={productsRef} className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Produits Phares</h2>
            <p className="section-subtitle">
              Une sélection de nos meilleures créations artisanales
            </p>
          </motion.div>

          {topProducts.length > 0 ? (
            <motion.div
              initial="hidden"
              animate={productsInView ? 'visible' : 'hidden'}
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {topProducts.map((p) => (
                <motion.div
                  key={p.slug}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="card group"
                >
<div className="h-64 relative overflow-hidden rounded-t-xl">
                    {p.image ? (
<img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-200 to-primary-300">
                        <div className="absolute inset-0 flex items-center justify-center text-4xl font-display text-primary-700/30">
                          {p.name?.charAt(0) || 'P'}
                        </div>
                      </div>
                    )}
                    <motion.div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-all duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                    <p className="text-secondary-600 mb-4 line-clamp-2">{p.description || 'Création artisanale'}</p>
                    <div className="flex items-center justify-between">
                      {p.price ? (
                        <span className="text-2xl font-bold text-primary-700">{p.price} DT</span>
                      ) : <span />}
                      <Link to={`/produits/${p.slug}`} className="btn-secondary">Voir</Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1,2,3].map((i) => (
                <div key={i} className="card p-6 animate-pulse">
                  <div className="h-64 bg-gray-200 rounded-xl mb-4" />
                  <div className="h-5 bg-gray-200 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-4/5" />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/produits">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary inline-flex items-center space-x-2"
              >
                <span>Voir tous les produits</span>
                <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Prêt à Créer avec la Céramique ?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Rejoignez nos formations et découvrez l'art de la céramique
            </p>
            <Link to="/formations">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-primary-700 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all"
              >
                Découvrir les formations
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
