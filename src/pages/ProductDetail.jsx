import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      setLoading(true); setError("");
      try { const data = await getProductById(id); if (active) setProduct(data); }
      catch (err) { if (active) setError(err.message || "No encontramos este producto."); }
      finally { if (active) setLoading(false); }
    }
    loadProduct();
    return () => { active = false; };
  }, [id]);

  if (loading) return <p className="detail-loading">Cargando información del producto…</p>;
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!product) return <p className="error">Producto no encontrado.</p>;

  return (
    <section className="product-detail">
      <Link to="/products">← Volver al catálogo</Link>
      <div className="detail-layout"><img src={product.thumbnail} alt={product.title} /><div className="detail-copy"><span className="eyebrow">DETALLE DEL PRODUCTO</span><h1>{product.title}</h1><span className="detail-category">{product.category}</span><p>{product.description}</p><strong className="detail-price">${Number(product.price).toFixed(2)}</strong><div className="detail-meta"><span>★ {Number(product.rating || 0).toFixed(1)} valoración</span><span>{product.stock ?? "—"} disponibles</span></div></div></div>
    </section>
  );
}

export default ProductDetail;
