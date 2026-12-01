import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Cart from "./components/Cart";
import { useCart } from "./context/CartContext";

export default function App() {
  const { totalItems } = useCart();

  return (
    <>
      <header className="site-header">
        <h1>
          <Link to="/" className="logo">Loja de Ternos</Link>
        </h1>
        <Link to="/carrinho" className="cart-link">
          Carrinho <span className="cart-count">{totalItems}</span>
        </Link>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produto/:id" element={<ProductPage />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="*" element={<p className="cart-empty">Página não encontrada.</p>} />
        </Routes>
      </main>
    </>
  );
}