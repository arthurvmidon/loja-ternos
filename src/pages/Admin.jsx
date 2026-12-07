import { useState, useEffect } from "react";
import axios from "axios";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

const categories = ["slim", "classico", "transpassado", "casual", "smoking", "noivo"];

const emptyForm = {
  name: "",
  price: "",
  category: "slim",
  stock: "",
  image: "",
  description: "",
};

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 3) errors.name = "Informe o nome do terno.";
  if (!(Number(form.price) > 0)) errors.price = "O preço deve ser maior que zero.";
  if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0 || form.stock === "") {
    errors.stock = "O estoque deve ser um número inteiro, 0 ou mais.";
  }
  if (!form.image.startsWith("/") && !form.image.startsWith("http")) {
    errors.image = "Use um caminho como /img/nome.jpg";
  }
  if (form.description.trim().length < 10) {
    errors.description = "Escreva uma descrição um pouco maior.";
  }

  return errors;
}

export default function Admin() {
  const { data: products, loading, error, reload } = useFetch(`${API_URL}/products`);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    document.title = "Admin | Loja de Ternos";
    return () => {
      document.title = "Loja de Ternos";
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
      image: product.image,
      description: product.description,
    });
    setErrors({});
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      stock: Number(form.stock),
      image: form.image.trim(),
      description: form.description.trim(),
    };

    setSaving(true);
    setMessage(null);

    try {
      if (editingId) {
        await axios.put(`${API_URL}/products/${editingId}`, payload);
        setMessage({ type: "ok", text: "Terno atualizado com sucesso." });
      } else {
        await axios.post(`${API_URL}/products`, payload);
        setMessage({ type: "ok", text: "Terno cadastrado com sucesso." });
      }

      cancelEdit();
      reload();
    } catch {
      setMessage({ type: "error", text: "Não foi possível salvar. A API está rodando?" });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(`Apagar "${product.name}"?`);
    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/products/${product.id}`);
      setMessage({ type: "ok", text: "Terno apagado." });
      if (editingId === product.id) cancelEdit();
      reload();
    } catch {
      setMessage({ type: "error", text: "Não foi possível apagar." });
    }
  }

  return (
    <div className="admin">
      <h2 className="section-title">Painel administrativo</h2>

      <form className="admin-form" onSubmit={handleSubmit} noValidate>
        <h3>{editingId ? "Editar terno" : "Cadastrar novo terno"}</h3>

        <div className="field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="admin-row-fields">
          <div className="field">
            <label htmlFor="price">Preço (R$)</label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              aria-invalid={Boolean(errors.price)}
            />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>

          <div className="field">
            <label htmlFor="stock">Estoque</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange}
              aria-invalid={Boolean(errors.stock)}
            />
            {errors.stock && <span className="field-error">{errors.stock}</span>}
          </div>

          <div className="field">
            <label htmlFor="category">Categoria</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="image">Caminho da imagem</label>
          <input
            id="image"
            name="image"
            placeholder="/img/meu-terno.jpg"
            value={form.image}
            onChange={handleChange}
            aria-invalid={Boolean(errors.image)}
          />
          {errors.image && <span className="field-error">{errors.image}</span>}
          <small>A foto precisa estar na pasta public/img do projeto.</small>
        </div>

        <div className="field">
          <label htmlFor="description">Descrição</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>

        {message && (
          <p className={message.type === "ok" ? "form-ok" : "form-error"}>{message.text}</p>
        )}

        <div className="admin-actions">
          <button className="checkout-submit" type="submit" disabled={saving}>
            {saving ? "Salvando..." : editingId ? "Salvar alterações" : "Cadastrar terno"}
          </button>
          {editingId && (
            <button className="admin-cancel" type="button" onClick={cancelEdit}>
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      <section className="admin-list">
        <h3>Ternos cadastrados {products && `(${products.length})`}</h3>

        {loading && !products && <p>Carregando...</p>}
        {error && <p className="form-error">{error}</p>}

        {products &&
          products.map((p) => (
            <div className="admin-item" key={p.id}>
              <div className="admin-item-info">
                <strong>{p.name}</strong>
                <span>
                  {formatBRL(p.price)} · {p.category} · estoque: {p.stock}
                </span>
              </div>
              <div className="admin-item-buttons">
                <button onClick={() => startEdit(p)}>Editar</button>
                <button className="danger" onClick={() => handleDelete(p)}>
                  Apagar
                </button>
              </div>
            </div>
          ))}
      </section>
    </div>
  );
}