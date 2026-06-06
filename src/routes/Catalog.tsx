import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';

const categories = Array.from(new Set(products.map((product) => product.category)));

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('category') || 'All';

  const visibleProducts = useMemo(() => {
    if (selected === 'All') return products;
    return products.filter((product) => product.category === selected);
  }, [selected]);

  return (
    <section className="page page-catalog">
      <div className="section-header">
        <span className="eyebrow">Explore products</span>
        <h2>Browse by category and discover the right gear.</h2>
      </div>

      <div className="filters-row">
        <button
          className={`filter-pill ${selected === 'All' ? 'active' : ''}`}
          onClick={() => setSearchParams({ category: 'All' })}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-pill ${selected === category ? 'active' : ''}`}
            onClick={() => setSearchParams({ category })}
          >
            {category}
          </button>
        ))}
      </div>

      <ProductGrid items={visibleProducts} />

      <div className="catalog-cta">
        <p>Prefer curated recommendations? Reach out and we’ll help you choose.</p>
        <Link className="button button-primary" to="/about">
          Our process
        </Link>
      </div>
    </section>
  );
}
