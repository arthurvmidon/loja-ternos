import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import useFetch from "../hooks/useFetch";
import { useCart } from "../context/CartContext";
import { API_URL } from "../api";

export default function Home() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("categoria") || "todos");
  const { data: products, loading, error } = useFetch(`${API_URL}/products`);

  if (loading) return <p className="cart-empty">Carregando...</p>;
  if (error) return <p className="cart-empty">Erro: {error}</p>;

  const visible =
    category === "todos" ? products : products.filter((p) => p.category === category);

  return (
    <>
      <h2 className="section-title">Nossa coleção</h2>

      <div className="toolbar">
        <label htmlFor="category">Categoria</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="todos">Todos</option>
          <option value="slim">Slim</option>
          <option value="classico">Clássico</option>
          <option value="transpassado">Transpassado</option>
          <option value="casual">Casual</option>
          <option value="smoking">Smoking</option>
          <option value="noivo">Noivo</option>
        </select>
        <span className="toolbar-count">{visible.length} ternos</span>
      </div>

      <div className="grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
    </>
  );
}