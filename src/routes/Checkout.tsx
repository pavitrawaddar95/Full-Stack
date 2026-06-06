import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const initialForm = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  country: '',
  postal: '',
  cardNumber: '',
};

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderSummary, setOrderSummary] = useState(items);

  const isEmpty = items.length === 0;

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = Object.values(form).every((value) => value.trim() !== '');
    if (!valid || isEmpty) return;

    setOrderSummary(items);
    clearCart();
    setOrderConfirmed(true);
  };

  if (isEmpty && !orderConfirmed) {
    return (
      <section className="page page-checkout">
        <div className="section-header">
          <span className="eyebrow">Checkout</span>
          <h2>Start your order after adding items to the cart.</h2>
        </div>
        <p>Your cart is empty. Add a few products before checking out.</p>
        <button type="button" className="button button-primary" onClick={() => navigate('/catalog')}>
          Browse products
        </button>
      </section>
    );
  }

  if (orderConfirmed) {
    return (
      <section className="page page-checkout">
        <div className="section-header">
          <span className="eyebrow">Order complete</span>
          <h2>Thanks for your purchase.</h2>
        </div>
        <p>
          Your order for {orderSummary.length} item{orderSummary.length === 1 ? '' : 's'} has been placed.
          We’ve emailed the confirmation details to {form.email}.
        </p>
        <div className="order-summary-card">
          <h3>Order summary</h3>
          <ul>
            {orderSummary.map((item) => (
              <li key={item.product.id}>
                {item.quantity} × {item.product.name}
              </li>
            ))}
          </ul>
          <p className="summary-total">Total paid: ${subtotal.toFixed(2)}</p>
        </div>
        <div className="checkout-actions">
          <Link className="button button-primary" to="/catalog">
            Continue shopping
          </Link>
          <Link className="button button-secondary" to="/">
            Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page page-checkout">
      <div className="section-header">
        <span className="eyebrow">Checkout</span>
        <h2>Complete your order with secure checkout.</h2>
      </div>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-field">
              Full name
              <input
                name="fullName"
                value={form.fullName}
                onChange={(event) => updateField('fullName', event.target.value)}
                required
              />
            </label>
            <label className="form-field">
              Email address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                required
              />
            </label>
          </div>
          <label className="form-field">
            Street address
            <input
              name="address"
              value={form.address}
              onChange={(event) => updateField('address', event.target.value)}
              required
            />
          </label>
          <div className="form-row">
            <label className="form-field">
              City
              <input
                name="city"
                value={form.city}
                onChange={(event) => updateField('city', event.target.value)}
                required
              />
            </label>
            <label className="form-field">
              Country
              <input
                name="country"
                value={form.country}
                onChange={(event) => updateField('country', event.target.value)}
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label className="form-field">
              Postal code
              <input
                name="postal"
                value={form.postal}
                onChange={(event) => updateField('postal', event.target.value)}
                required
              />
            </label>
            <label className="form-field">
              Card number
              <input
                name="cardNumber"
                value={form.cardNumber}
                onChange={(event) => updateField('cardNumber', event.target.value)}
                required
              />
            </label>
          </div>
          <button type="submit" className="button button-primary">
            Place order
          </button>
        </form>

        <aside className="checkout-summary">
          <div className="summary-card">
            <span className="eyebrow">Order details</span>
            <h3>{items.length} items in your cart</h3>
            <ul>
              {items.map((item) => (
                <li key={item.product.id}>
                  {item.quantity} × {item.product.name}
                </li>
              ))}
            </ul>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <p className="summary-note">Secure checkout powered by Atlas Catalog.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
