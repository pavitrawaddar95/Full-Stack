import { Link } from 'react-router-dom';
import { ProductGrid } from '../components/ProductGrid';
import { products } from '../data/products';

export default function Home() {
  return (
    <section className="page page-home">
      <div className="hero-card">
        <div>
          <span className="eyebrow">Atlas Catalog</span>
          <h1>Premium products designed to elevate every project.</h1>
          <p>
            Explore a curated collection of modern gear, hand-picked for creators, teams, and
            everyday professionals.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/catalog">
              Browse Catalog
            </Link>
            <Link className="button button-secondary" to="/about">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-artwork">
          <div className="hero-badge">Fast, reliable storefront experience</div>
          <img src="/assets/hero-illustration.svg" alt="Product catalog preview" loading="lazy" />
        </div>
      </div>
      <section className="featured-section">
        <div className="section-header">
          <span className="eyebrow">Featured collection</span>
          <h2>Editor’s picks for modern teams</h2>
        </div>
        <ProductGrid items={products.slice(0, 4)} />
      </section>
    </section>
  );
}
