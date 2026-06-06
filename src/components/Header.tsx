import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark">A</span>
        <div>
          <p className="brand-name">Atlas Catalog</p>
          <p className="brand-tag">Curated product discovery</p>
        </div>
      </div>
      <nav aria-label="Primary navigation" className="site-nav">
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/" end>
          Home
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/catalog">
          Catalog
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'active' : undefined)} to="/about">
          About
        </NavLink>
      </nav>
    </header>
  );
}
