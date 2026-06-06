import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

function ProductDetails({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-detail-card">
      <div className="product-detail-media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-detail-copy">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div className="product-meta">
          <span className="badge">Rating {product.rating.toFixed(1)}</span>
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
        <div className="tag-list">
          {product.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="action-row">
          <Link to="/catalog" className="button button-secondary">
            Back to catalog
          </Link>
          <button type="button" className="button button-primary" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProductPage() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="page page-notfound">
        <h1>Product not found</h1>
        <p>The item you’re looking for is not available.</p>
        <Link className="button button-primary" to="/catalog">
          Explore catalog
        </Link>
      </section>
    );
  }

  return (
    <section className="page page-product">
      <ProductDetails product={product} />
    </section>
  );
}
