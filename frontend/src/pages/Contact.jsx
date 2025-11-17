import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, { publicKey: PUBLIC_KEY });
        toast.success('Message envoyé avec succès. Merci!');
      } else {
        // Fallback demo: no keys configured
        toast.success('Message simulé (configure EmailJS pour envoyer réellement).');
      }
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      toast.error("Erreur d'envoi. Réessayez plus tard.");
    }
  };

  const contactInfo = [
    {
      icon: <FiPhone size={24} />,
      title: 'Téléphone',
      info: '+216 94 693 749',
      link: 'tel:+21694693749',
      color: 'bg-blue-500'
    },
    {
      icon: <FiMail size={24} />,
      title: 'Email',
      info: 'mariembayed2003@gmail.com',
      link: 'mailto:mariembayed2003@gmail.com',
      color: 'bg-green-500'
    },
    {
      icon: <FiMapPin size={24} />,
      title: 'Adresse',
      info: 'Tunisie',
      link: null,
      color: 'bg-purple-500'
    },
    {
      icon: <FiClock size={24} />,
      title: 'Horaires',
      info: 'Lun-Ven: 9h-18h, Sam: 9h-13h',
      link: null,
      color: 'bg-orange-500'
    }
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
          <h1 className="section-title">Contactez-nous</h1>
          <p className="section-subtitle">
            Une question ? Un projet ? N'hésitez pas à nous contacter, nous serons ravis de vous répondre !
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 ${item.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-secondary-900">{item.title}</h3>
              {item.link ? (
                <a href={item.link} className="text-secondary-600 hover:text-primary-600 transition-colors">
                  {item.info}
                </a>
              ) : (
                <p className="text-secondary-600">{item.info}</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-display font-bold mb-6 text-secondary-900">
              Envoyez-nous un message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Votre nom"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+216 XX XXX XXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Sujet *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Votre message..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Envoyer le message</span>
                <FiSend />
              </motion.button>
            </form>
          </motion.div>

          {/* Map & Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <FiMapPin size={48} className="mx-auto text-primary-600 mb-4" />
                <p className="text-secondary-600 font-medium">Carte Google Maps</p>
                <p className="text-sm text-secondary-500 mt-2">Intégration à venir</p>
              </div>
            </div>

            {/* FAQ Quick */}
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-8">
              <h3 className="text-xl font-display font-bold mb-4 text-secondary-900">
                Questions fréquentes
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-secondary-800 mb-1">Délai de réponse ?</h4>
                  <p className="text-sm text-secondary-600">Nous répondons sous 24h ouvrables.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-800 mb-1">Livraison disponible ?</h4>
                  <p className="text-sm text-secondary-600">Oui, livraison dans toute la Tunisie.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-800 mb-1">Formations en groupe ?</h4>
                  <p className="text-sm text-secondary-600">Oui, nous proposons des formations sur mesure pour groupes.</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-display font-bold mb-4 text-secondary-900">
                Suivez-nous
              </h3>
              <p className="text-secondary-600 mb-4">Restez connecté avec nous sur les réseaux sociaux</p>
              <div className="flex space-x-4">
                <a href={import.meta.env.VITE_FACEBOOK_URL || '#'} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href="https://www.instagram.com/ceramio_/?igsh=MWM4dzB4bXQ5aGl5Mg%3D%3D&utm_source=qr#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center text-white hover:bg-pink-700 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/></svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
