import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { API_URL } from "../api";

const categories = [
  { slug: "slim", label: "Slim", text: "Corte ajustado e moderno" },
  { slug: "classico", label: "Clássico", text: "Caimento tradicional" },
  { slug: "transpassado", label: "Transpassado", text: "Dois peitos, visual marcante" },
  { slug: "casual", label: "Casual", text: "Leve para o dia a dia" },
  { slug: "smoking", label: "Smoking", text: "Para eventos de gala" },
  { slug: "noivo", label: "Noivo", text: "Para o grande dia" },
];

const perks = [
  { title: "Frete grátis", text: "Acima de R$ 1.500" },
  { title: "Parcele em até 6x", text: "No cartão de crédito" },
  { title: "Tecidos selecionados", text: "Conforto e durabilidade" },
  { title: "Troca facilitada", text: "Sem complicação" },
];

export default function Landing() {
  const { addToCart } = useCart();
  const { data: products, loading, error } = useFetch(`${API_URL}/products`);
  const [heroFailed, setHeroFailed] = useState(false);

  const featured = products ? products.slice(0, 4) : [];

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="hero-eyebrow">Nova coleção</span>
          <h1>
            Elegância que <em>veste</em> cada ocasião
          </h1>
          <p>
            Do escritório ao altar: ternos com caimento impecável para quem
            entende que a primeira impressão faz toda a diferença.
          </p>
          <div className="hero-actions">
            <Link to="/loja" className="btn btn-gold">
              Ver coleção
            </Link>
            <Link to="/loja?categoria=noivo" className="btn btn-outline">
              Ternos para noivos
            </Link>
          </div>
        </div>

        <div className="hero-media">
          {!heroFailed && (
            <img
              src="/img/terno-azul-marinho-slim.jpg"
              alt="Terno slim azul marinho"
              onError={() => setHeroFailed(true)}
            />
          )}
        </div>
      </section>

      <section className="perks">
        {perks.map((perk) => (
          <div className="perk" key={perk.title}>
            <strong>{perk.title}</strong>
            <span>{perk.text}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Escolha seu estilo</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/loja?categoria=${cat.slug}`}
              className="category-card"
            >
              <h3>{cat.label}</h3>
              <p>{cat.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {!loading && !error && featured.length > 0 && (
        <section className="section">
          <h2 className="section-title">Destaques</h2>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        </section>
      )}

      <section className="cta">
        <h2>Seu próximo terno está aqui</h2>
        <p>Conheça toda a coleção e encontre o corte ideal pra você.</p>
        <Link to="/loja" className="btn btn-gold">
          Explorar a loja
        </Link>
      </section>
    </>
  );
}