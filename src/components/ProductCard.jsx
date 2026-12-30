import { Link } from "react-router-dom";

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="product-card">
      <Link className="product-image" to={`/products/${product.id}`} aria-label={`Ver ${product.title}`}>
        <span className="image-category">{product.category}</span>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <div className="product-card-heading"><h3>{product.title}</h3><span className="rating">★ {Number(product.rating || 0).toFixed(1)}</span></div>
        <p className="product-description">{product.description}</p>
        <div className="product-card-bottom"><strong className="price">${Number(product.price).toFixed(2)}</strong><span className="stock">{product.stock ?? "—"} disponibles</span></div>
        <div className="product-actions">
          <Link className="button button-outline" to={`/products/${product.id}`}>Ver producto <span aria-hidden="true">↗</span></Link>
          <button className="icon-action" type="button" onClick={() => onEdit(product)} aria-label={`Editar ${product.title}`} title="Editar">✎</button>
          <button className="icon-action danger" type="button" onClick={() => onDelete(product.id)} aria-label={`Eliminar ${product.title}`} title="Eliminar">×</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
