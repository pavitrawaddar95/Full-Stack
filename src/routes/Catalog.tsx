import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';

const categories = Array.from(new Set(products.map((product) => product.category)));

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';

  const visibleProducts = useMemo(() => {
    let filtered = products;

    if (selected !== 'All') {
      filtered = filtered.filter((product) => product.category === selected);
    }

    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term) ||
          product.tags.some((tag) => tag.toLowerCase().includes(term))
      );
    }

    return filtered;
  }, [selected, searchQuery]);

  const updateSearch = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value.trim()) {
      params.set('q', value);
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  return (
    <section className="page page-catalog">
      <div className="section-header">
        <span className="eyebrow">Explore products</span>
        <h2>Browse by category and discover the right gear.</h2>
      </div>

      <div className="catalog-toolbar">
        <label className="search-field">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search by name, category, or tag"
          />
        </label>
        <div className="search-count">
          {visibleProducts.length} product{visibleProducts.length === 1 ? '' : 's'} found
        </div>
      </div>

      <div className="filters-row">
        <button
          className={`filter-pill ${selected === 'All' ? 'active' : ''}`}
          onClick={() => {
            const params = new URLSearchParams(searchParams);
            params.set('category', 'All');
            setSearchParams(params);
          }}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-pill ${selected === category ? 'active' : ''}`}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set('category', category);
              setSearchParams(params);
            }}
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
