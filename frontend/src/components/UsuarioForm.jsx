import { useState } from "react";

export default function UsuarioForm({ onSalvar }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erroLocal, setErroLocal] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErroLocal(null);

    if (!nome.trim() || !email.trim()) {
      setErroLocal("Preencha pelo menos o nome e o e-mail do leitor.");
      return;
    }

    const sucesso = await onSalvar({
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
    });

    if (sucesso) {
      setNome("");
      setEmail("");
      setTelefone("");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      {erroLocal && <p style={{ color: "red" }}>{erroLocal}</p>}

      <div>
        <label>Nome: </label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome completo"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>E-mail: </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@exemplo.com"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Telefone: </label>
        <input
          type="text"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="(00) 00000-0000"
        />
      </div>

      <button type="submit" style={{ marginTop: "10px" }}>
        Cadastrar Leitor
      </button>
    </form>
  );
}