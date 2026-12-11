import { useState } from "react";
import axios from "axios";
import { API_URL } from "../api";

export default function Cadastro() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleCadastro(e) {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      const buscaUsuario = await axios.get(`${API_URL}/users`, {
        params: {
          email: email,
        },
      });

      if (buscaUsuario.data.length > 0) {
        alert("Este e-mail já está cadastrado!");
        return;
      }

      await axios.post(`${API_URL}/users`, {
        name: name,
        email: email,
        password: password,
        role: "customer",
      });

      alert("Cadastro realizado com sucesso!");

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
      alert("Erro ao realizar cadastro!");
    }
  }

  return (
    <div>
      <h1>Criar conta</h1>

      <form onSubmit={handleCadastro}>
        <div>
          <label>Nome</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>E-mail</label>
          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Senha</label>
          <input
            type="password"
            placeholder="Crie uma senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
