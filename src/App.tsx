import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './components/ui/Toast';
import Layout from './components/Layout';
import Home from './pages/Home';
import Cakes from './pages/Cakes';
import Customizer from './pages/Customizer';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import TrackOrder from './pages/TrackOrder';
import NotFound from './pages/NotFound';
import { PageMeta } from './components/PageMeta';
import './index.css';

function App() {
  return (
    <ToastProvider>
      <Router>
        <PageMeta />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cakes" element={<Cakes />} />
            <Route path="/customizer" element={<Customizer />} />
            <Route path="/cake/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/track" element={<TrackOrder />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </ToastProvider>
  );
}

export default App;