import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import LoadingShell from './components/LoadingShell';

const Home = lazy(() => import('./routes/Home'));
const Catalog = lazy(() => import('./routes/Catalog'));
const ProductPage = lazy(() => import('./routes/ProductPage'));
const Cart = lazy(() => import('./routes/Cart'));
const Checkout = lazy(() => import('./routes/Checkout'));
const About = lazy(() => import('./routes/About'));

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Suspense fallback={<LoadingShell />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
