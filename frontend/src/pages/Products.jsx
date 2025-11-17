import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { getCatalogProducts } from '@/utils/catalog';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 300]);

  const categories = [
    { id: 'all', name: 'Tous' },
    { id: 'cosmetique', name: 'Cosmétique' },
    { id: 'artisanale', name: 'Artisanale' },
    { id: 'outils', name: 'Outils' },
  ];

  // Catalog merges mock.js + local additions
  const [list, setList] = useState([]);
  useEffect(() => {
    getCatalogProducts().then(setList);
  }, []);
  
  // Update when admin adds items
  useEffect(() => {
    const handler = () => getCatalogProducts().then(setList);
    window.addEventListener('catalog-updated', handler);
    return () => window.removeEventListener('catalog-updated', handler);
  }, []);
  
  const products = list;

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-title">Nos Produits</h1>
          <p className="section-subtitle">
            Découvrez notre collection d'argiles naturelles et d'outils artisanaux
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl p-6 shadow-md sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <FiFilter className="text-primary-600" size={20} />
                <h3 className="text-xl font-semibold">Filtres</h3>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Rechercher
                </label>
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Nom du produit..."
                    className="w-full pl-10 input-field"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary-700 mb-3">
                  Catégories
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <motion.button
                      key={category.id}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === category.id
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-50 text-secondary-700 hover:bg-gray-100'
                      }`}
                    >
                      {category.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Prix: {priceRange[0]} DT - {priceRange[1]} DT
                </label>
                <input
                  type="range"
                  min="0"
                  max="300"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
              </div>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    variants={itemVariants}
                    layout
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ y: -8 }}
                    className="card group"
                  >
                    <Link to={`/produits/${product.slug}`}>
<div className="h-64 relative overflow-hidden rounded-t-xl">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-300">
                            <div className="absolute inset-0 flex items-center justify-center text-5xl font-display text-white/40">
                              {product.name.charAt(0)}
                            </div>
                          </div>
                        )}
                        <motion.div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-all duration-300" />
                      </div>
                    </Link>

                    <div className="p-5">
                      <Link to={`/produits/${product.slug}`}>
                        <h3 className="text-lg font-semibold mb-2 hover:text-primary-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-center mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'}
                          >
                            ★
                          </span>
                        ))}
                        <span className="ml-2 text-sm text-secondary-600">({product.rating})</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary-700">
                          {product.price} DT
                        </span>
                        <Link to={`/produits/${product.slug}`} className="btn-secondary">
                          Voir
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-2xl text-secondary-600">Aucun produit trouvé</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
