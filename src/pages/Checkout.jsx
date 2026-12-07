import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  cep: "",
  address: "",
  city: "",
  payment: "pix",
};

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 3) errors.name = "Informe seu nome completo.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "E-mail inválido.";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Telefone inválido.";
  if (form.cep.replace(/\D/g, "").length !== 8) errors.cep = "O CEP deve ter 8 números.";
  if (form.address.trim().length < 5) errors.address = "Informe o endereço.";
  if (form.city.trim().length < 2) errors.city = "Informe a cidade.";

  return errors;
}

function Field({ label, name, value, onChange, error, ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    document.title = "Finalizar compra | Loja de Ternos";
    return () => {
      document.title = "Loja de Ternos";
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    try {
      const order = {
        customer: form,
        items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total: totalPrice,
      };

      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        order
      );

      setOrderId(response.data.id);
      clearCart();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="checkout-done">
        <h2 className="section-title">Pedido recebido!</h2>
        <p>Obrigado pela compra. Número do pedido: #{orderId}</p>
        <Link to="/loja" className="btn btn-gold checkout-btn">
          Continuar comprando
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <p className="cart-empty">
        Seu carrinho está vazio. <Link to="/loja">Ir para a loja</Link>
      </p>
    );
  }

  return (
    <div className="checkout">
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <h2>Seus dados</h2>

        <Field label="Nome completo" name="name" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
        <Field label="E-mail" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
        <Field label="Telefone" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} autoComplete="tel" />
        <Field label="CEP" name="cep" value={form.cep} onChange={handleChange} error={errors.cep} inputMode="numeric" autoComplete="postal-code" />
        <Field label="Endereço" name="address" value={form.address} onChange={handleChange} error={errors.address} autoComplete="street-address" />
        <Field label="Cidade" name="city" value={form.city} onChange={handleChange} error={errors.city} />

        <div className="field">
          <label htmlFor="payment">Forma de pagamento</label>
          <select id="payment" name="payment" value={form.payment} onChange={handleChange}>
            <option value="pix">Pix</option>
            <option value="cartao">Cartão de crédito</option>
            <option value="boleto">Boleto</option>
          </select>
        </div>

        {status === "error" && (
          <p className="form-error">
            Não foi possível enviar o pedido. Confira sua conexão e tente de novo.
          </p>
        )}

        <button className="checkout-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Confirmar pedido"}
        </button>
      </form>

      <aside className="checkout-summary">
        <h2>Resumo</h2>
        {cart.map((item) => (
          <div className="summary-item" key={item.id}>
            <span>
              {item.quantity}x {item.name}
            </span>
            <span>{formatBRL(item.price * item.quantity)}</span>
          </div>
        ))}
        <p className="summary-total">Total: {formatBRL(totalPrice)}</p>
      </aside>
    </div>
  );
}