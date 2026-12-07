import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Cart() {
  const { cart, increase, decrease, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <p className="cart-empty">
        Seu carrinho está vazio. <Link to="/loja">Ver a loja</Link>
      </p>
    );
  }

  return (
    <section className="cart">
      <h2>Seu carrinho</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <span className="cart-item-name">{item.name}</span>

          <div className="cart-item-qty">
            <button onClick={() => decrease(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button
              onClick={() => increase(item.id)}
              disabled={item.quantity >= item.stock}
            >
              +
            </button>
          </div>

          <span>{formatBRL(item.price * item.quantity)}</span>
          <button onClick={() => removeFromCart(item.id)}>Remover</button>
        </div>
      ))}

      <p className="cart-total">Total: {formatBRL(totalPrice)}</p>

      <Link to="/checkout" className="btn btn-gold checkout-btn">
        Finalizar compra
      </Link>
    </section>
  );
}