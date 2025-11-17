import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCatalogProducts } from '@/utils/catalog';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getCatalogProducts().then((all) => setProduct(all.find((p) => p.slug === slug)));
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="section-title mb-2">Produit introuvable</h1>
          <Link to="/produits" className="btn-primary">Retour aux produits</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
<div className="h-96 rounded-2xl overflow-hidden bg-primary-100 flex items-center justify-center">
              {product.image ? (
<img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-7xl font-display text-white/40">{product.name.charAt(0)}</span>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">{product.name}</h1>
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'}>★</span>
              ))}
              <span className="ml-2 text-secondary-600">({product.rating})</span>
            </div>
            <p className="text-secondary-700 mb-6">{product.description}</p>

            <ul className="space-y-2 mb-6 text-secondary-700">
              {product.specs?.map((s, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <span className="w-2 h-2 bg-primary-600 rounded-full mt-2"></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between mt-6">
              <span className="text-3xl font-bold text-primary-700">{product.price} DT</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
