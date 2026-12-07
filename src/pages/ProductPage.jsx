import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useCart } from "../context/CartContext";
import { API_URL } from "../api";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { data: products, loading, error } = useFetch(`${API_URL}/products`);

  if (loading) return <p className="cart-empty">Carregando...</p>;
  if (error) return <p className="cart-empty">Erro: {error}</p>;

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="cart-empty">Terno não encontrado.</p>;

  return (
    <section className="product-page">
      <Link to="/loja">← Voltar para a loja</Link>

      <div className="product-page-content">
        <img src={product.image} alt={product.name} />

        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p className="product-page-price">
            {product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
          </p>
          <button onClick={() => addToCart(product)} disabled={product.stock === 0}>
            {product.stock === 0 ? "Esgotado" : "Adicionar ao carrinho"}
          </button>
        </div>
      </div>
    </section>
  );
}