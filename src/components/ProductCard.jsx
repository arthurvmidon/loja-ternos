import { Link } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  const lastUnits = product.stock > 0 && product.stock <= 5;

  return (
    <article className="card">
      <Link to={`/produto/${product.id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>

      <div className="card-body">
        <Link to={`/produto/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <p className="price">
          {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </p>

        {lastUnits && <span className="badge">Últimas unidades</span>}

        <button onClick={() => onAdd(product)} disabled={product.stock === 0}>
          {product.stock === 0 ? "Esgotado" : "Adicionar"}
        </button>
      </div>
    </article>
  );
}