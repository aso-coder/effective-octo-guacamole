import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Formations from './pages/Formations';
import FormationDetail from './pages/FormationDetail';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="produits" element={<Products />} />
        <Route path="produits/:slug" element={<ProductDetail />} />
        <Route path="formations" element={<Formations />} />
        <Route path="formations/:slug" element={<FormationDetail />} />
        <Route path="a-propos" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
