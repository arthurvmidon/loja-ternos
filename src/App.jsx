import { useState, useEffect } from "react";
import { Routes, Route, Link, NavLink, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";
import Cart from "./components/Cart";

import { useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";

export default function App() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="topbar">
        Frete grátis acima de R$ 1.500 · Parcele em até 6x
      </div>

      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <Link to="/" className="brand">
          <span className="logo">
            Loja de <span>Ternos</span>
          </span>
          <span className="tagline">Alfaiataria &amp; Elegância</span>
        </Link>

        <nav className="nav">
          <NavLink to="/" end className="nav-link">
            Início
          </NavLink>

          <NavLink to="/loja" className="nav-link">
            Loja
          </NavLink>

          {user?.role === "admin" && (
            <NavLink to="/admin" className="nav-link">
              Admin
            </NavLink>
          )}

          {!user ? (
            <>
              <NavLink to="/login" className="nav-link">
                Entrar
              </NavLink>

              <NavLink to="/cadastro" className="nav-link">
                Criar conta
              </NavLink>
            </>
          ) : (
            <>
              <Link
                to={user.role === "admin" ? "/admin" : "/"}
                className="nav-link"
              >
                Olá, {user.name}
              </Link>

              <button onClick={logout} className="nav-link">
                Sair
              </button>
            </>
          )}

          <NavLink to="/carrinho" className="nav-link cart-link">
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>

            <span className="cart-count">{totalItems}</span>
            <span className="sr-only">Carrinho</span>
          </NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/" element={<Landing />} />
          <Route path="/loja" element={<Home />} />
          <Route path="/produto/:id" element={<ProductPage />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route
            path="/admin"
            element={
              user?.role === "admin" ? <Admin /> : <Navigate to="/" replace />
            }
          />

          <Route
            path="*"
            element={<p className="cart-empty">Página não encontrada.</p>}
          />
        </Routes>
      </main>
    </>
  );
}
