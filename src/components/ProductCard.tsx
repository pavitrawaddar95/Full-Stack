import { Link } from 'react-router-dom';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card-body">
        <span className="eyebrow">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card-footer">
          <span className="price">${product.price.toFixed(2)}</span>
          <Link className="button button-slim" to={`/catalog/${product.id}`}>
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
