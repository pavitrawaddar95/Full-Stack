import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();

  if (!items.length) {
    return (
      <section className="page page-cart">
        <div className="section-header">
          <span className="eyebrow">Shopping cart</span>
          <h2>Your cart is empty.</h2>
        </div>
        <p>Browse the catalog and add a few products to see them here.</p>
        <Link className="button button-primary" to="/catalog">
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="page page-cart">
      <div className="section-header">
        <span className="eyebrow">Shopping cart</span>
        <h2>Review your selected items before checkout.</h2>
      </div>

      <div className="cart-grid">
        <div className="cart-list">
          {items.map((item) => (
            <article key={item.product.id} className="cart-item">
              <img src={item.product.image} alt={item.product.name} loading="lazy" />
              <div>
                <h3>{item.product.name}</h3>
                <p>{item.product.category}</p>
                <div className="cart-quantity">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-footer">
                  <span className="price">${(item.product.price * item.quantity).toFixed(2)}</span>
                  <button
                    type="button"
                    className="button button-secondary button-slim"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <div className="summary-card">
            <span className="eyebrow">Order summary</span>
            <h3>{items.length} items</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <Link className="button button-primary" to="/checkout">
              Continue to checkout
            </Link>
            <button type="button" className="button button-secondary" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
