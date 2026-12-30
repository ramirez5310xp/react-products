import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Nexo, inicio">
        <span className="brand-mark" aria-hidden="true">N</span>
        <span className="brand-copy"><strong>nexo</strong><small>PRODUCT STUDIO</small></span>
      </NavLink>
      <nav className="main-nav" aria-label="Navegación principal">
        <NavLink to="/" end>Resumen</NavLink>
        <NavLink to="/products">Productos</NavLink>
      </nav>
      <div className="header-profile"><span className="avatar">ER</span><span><strong>Eduardo Ramírez</strong><small>Administrador</small></span></div>
    </header>
  );
}

export default Navbar;
