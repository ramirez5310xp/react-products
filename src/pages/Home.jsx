import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="welcome-page">
      <div className="welcome-copy">
        <span className="eyebrow"><i /> ESPACIO DE TRABAJO</span>
        <h1>Todo tu catálogo,<br /><em>en un solo lugar.</em></h1>
        <p>Explora productos, encuentra lo que buscas y administra tu catálogo desde una interfaz clara y sencilla.</p>
        <Link className="button button-primary welcome-cta" to="/products">Explorar productos <span aria-hidden="true">→</span></Link>
      </div>
      <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card"><span className="art-spark">✳</span><div className="art-product"><span>✦</span></div><b>Tu próxima<br />gran compra.</b><small>Ideas para cada día</small></div><span className="art-dot dot-one" /><span className="art-dot dot-two" /></div>
      <div className="welcome-foot"><span>CATÁLOGO DIGITAL</span><span>DISEÑADO PARA EXPLORAR <b>↗</b></span></div>
    </section>
  );
}

export default Home;
