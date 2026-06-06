import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="page page-about">
      <div className="section-header">
        <span className="eyebrow">Our story</span>
        <h2>Design-driven product discovery for modern web teams.</h2>
      </div>
      <div className="about-grid">
        <article>
          <h3>Purpose-built curation</h3>
          <p>
            Atlas Catalog is designed to showcase digital products with clean presentation, fast
            performance, and a frictionless browsing experience.
          </p>
        </article>
        <article>
          <h3>Modern architecture</h3>
          <p>
            Built with React, Vite, and route-based code splitting for minimal load times and smooth
            navigation.
          </p>
        </article>
        <article>
          <h3>Production-ready deployment</h3>
          <p>
            Optimized for static hosting platforms like Vercel and Netlify with a modern client-side
            router fallback policy.
          </p>
        </article>
      </div>
      <Link className="button button-secondary" to="/catalog">
        View catalog
      </Link>
    </section>
  );
}
