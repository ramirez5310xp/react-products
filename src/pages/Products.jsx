import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import { getProducts, searchProducts, getCategories, getProductsByCategory, createProduct, updateProduct, deleteProduct } from "../services/productService";

const emptyForm = { title: "", price: "", description: "" };

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const limit = 12;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  async function loadProducts(pageNumber = 1) {
    try {
      setLoading(true); setError("");
      const data = await getProducts(limit, (pageNumber - 1) * limit);
      setProducts(data.products); setTotal(data.total);
    } catch (err) { setError(err.message || "No pudimos cargar los productos."); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    loadProducts();
    getCategories().then(setCategories).catch(() => {});
  }, []);

  async function handleSearch(event) {
    event.preventDefault(); setPage(1); setError("");
    if (!search.trim()) { setCategory(""); loadProducts(1); return; }
    try { setLoading(true); const data = await searchProducts(search.trim()); setProducts(data.products); setTotal(data.total); }
    catch (err) { setError(err.message || "No pudimos completar la búsqueda."); }
    finally { setLoading(false); }
  }

  async function handleCategory(event) {
    const selected = event.target.value; setCategory(selected); setSearch(""); setPage(1); setError("");
    try {
      setLoading(true);
      if (!selected) { await loadProducts(1); return; }
      const data = await getProductsByCategory(selected); setProducts(data.products); setTotal(data.total);
    } catch (err) { setError(err.message || "No pudimos filtrar los productos."); }
    finally { setLoading(false); }
  }

  function openCreate() { setEditingId(null); setForm(emptyForm); setFormOpen(true); setNotice(""); }
  function handleEdit(product) { setEditingId(product.id); setForm({ title: product.title, price: product.price, description: product.description || "" }); setFormOpen(true); setNotice(""); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function handleFormChange(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function handleSave(event) {
    event.preventDefault(); setError("");
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) {
        const updated = await updateProduct(editingId, payload);
        setProducts((current) => current.map((product) => product.id === editingId ? { ...product, ...updated, ...payload } : product));
        setNotice("Producto actualizado correctamente.");
      } else {
        const created = await createProduct(payload);
        setProducts((current) => [{ ...created, ...payload, id: created.id || Date.now(), rating: 0, stock: 0, category: "nuevo", thumbnail: "https://placehold.co/600x440/f0f3ee/5c7562?text=Nuevo+producto" }, ...current].slice(0, limit));
        setNotice("Producto agregado al catálogo.");
      }
      setForm(emptyForm); setEditingId(null); setFormOpen(false);
    } catch (err) { setError(err.message || "No pudimos guardar el producto."); }
  }

  async function handleDelete(id) {
    if (!window.confirm("¿Quieres eliminar este producto del catálogo de prueba?")) return;
    try { await deleteProduct(id); setProducts((current) => current.filter((product) => product.id !== id)); setNotice("Producto eliminado."); }
    catch (err) { setError(err.message || "No pudimos eliminar el producto."); }
  }

  return (
    <section className="catalog-page">
      <div className="page-heading"><div><span className="eyebrow"><i /> CATÁLOGO</span><h1>Productos</h1><p>Administra y descubre los artículos de tu colección.</p></div><button className="button button-primary add-button" type="button" onClick={openCreate}><span aria-hidden="true">＋</span> Agregar producto</button></div>
      <div className="catalog-stats"><div><span className="stat-icon">▦</span><span><small>Productos en catálogo</small><strong>{total.toLocaleString("es-SV")}</strong></span></div><div><span className="stat-icon mint">⌕</span><span><small>Vista actual</small><strong>{category ? "Por categoría" : search ? "Búsqueda" : "Todos los productos"}</strong></span></div><span className="api-status"><i /> Datos de DummyJSON</span></div>
      <div className="catalog-toolbar"><form className="search-form" onSubmit={handleSearch}><span aria-hidden="true">⌕</span><input aria-label="Buscar productos" type="search" placeholder="Busca por nombre o palabra clave..." value={search} onChange={(event) => setSearch(event.target.value)} /><button className="button button-primary" type="submit">Buscar</button></form><label className="category-control"><span>Categoría</span><select value={category} onChange={handleCategory}><option value="">Todas las categorías</option>{categories.map((item) => { const value = item.slug ?? item; const label = item.name ?? item; return <option key={value} value={value}>{label}</option>; })}</select></label></div>
      {formOpen && <section className="editor-panel"><div className="editor-heading"><div><span className="eyebrow">{editingId ? "ACTUALIZAR CATÁLOGO" : "NUEVO ARTÍCULO"}</span><h2>{editingId ? "Editar producto" : "Agregar producto"}</h2></div><button className="close-button" type="button" onClick={() => { setFormOpen(false); setEditingId(null); setForm(emptyForm); }} aria-label="Cerrar formulario">×</button></div><form className="product-form" onSubmit={handleSave}><label>Nombre del producto<input name="title" placeholder="Ej. Lámpara de escritorio" value={form.title} onChange={handleFormChange} required /></label><label>Precio (USD)<input name="price" type="number" min="0" step="0.01" placeholder="0.00" value={form.price} onChange={handleFormChange} required /></label><label className="description-field">Descripción<textarea name="description" placeholder="Describe brevemente el producto..." value={form.description} onChange={handleFormChange} rows="3" /></label><div className="form-actions"><button className="button button-primary" type="submit">{editingId ? "Guardar cambios" : "Agregar al catálogo"}</button><button className="button button-quiet" type="button" onClick={() => { setFormOpen(false); setEditingId(null); setForm(emptyForm); }}>Cancelar</button></div></form></section>}
      {notice && <p className="notice" role="status"><span>✓</span>{notice}<small>DummyJSON simula los cambios; no los conserva en el servidor.</small></p>}
      {error && <p className="error-message" role="alert"><strong>No se pudo completar la acción.</strong> {error}<button type="button" onClick={() => setError("")}>Cerrar</button></p>}
      <div className="results-heading"><div><h2>{search ? `Resultados para “${search}”` : category ? "Selección por categoría" : "Explora el catálogo"}</h2><span>{loading ? "Cargando productos…" : `${products.length} productos en esta página`}</span></div><span className="sort-note">ORDENADOS PARA EXPLORAR <b>↘</b></span></div>
      {loading ? <div className="loading-state"><span className="loader" /><p>Preparando tu catálogo…</p></div> : error && products.length === 0 ? null : <ProductList products={products} onEdit={handleEdit} onDelete={handleDelete} />}
      {!loading && !error && products.length === 0 && <div className="empty-state"><span>⌕</span><h3>No encontramos productos</h3><p>Prueba con otra búsqueda o selecciona una categoría diferente.</p><button className="button button-outline" type="button" onClick={() => { setSearch(""); setCategory(""); setPage(1); loadProducts(1); }}>Ver todo el catálogo</button></div>}
      {!loading && !search.trim() && !category && products.length > 0 && <div className="pagination"><button className="button button-outline" type="button" onClick={() => { const next = page - 1; setPage(next); loadProducts(next); }} disabled={page <= 1}>← Anterior</button><span>Página <strong>{page}</strong> de {totalPages}</span><button className="button button-outline" type="button" onClick={() => { const next = page + 1; setPage(next); loadProducts(next); }} disabled={page >= totalPages}>Siguiente →</button></div>}
      <p className="demo-disclaimer">Este catálogo usa DummyJSON con fines demostrativos. Las altas, ediciones y eliminaciones son simuladas.</p>
    </section>
  );
}

export default Products;
