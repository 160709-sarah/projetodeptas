import { useEffect, useState } from "react";

export default function UsuarioForm({ onSalvar, leitorEditando, onCancelarEdicao }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [erroLocal, setErroLocal] = useState(null);

  useEffect(() => {
    if (leitorEditando) {
      setNome(leitorEditando.nome || "");
      setEmail(leitorEditando.email || "");
      setTelefone(leitorEditando.telefone || "");
      setErroLocal(null);
    } else {
      limparCampos();
    }
  }, [leitorEditando]);

  function limparCampos() {
    setNome("");
    setEmail("");
    setTelefone("");
    setErroLocal(null);
  }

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
      telefone: telefone.trim() || undefined,
    });

    if (sucesso) {
      limparCampos();
    }
  }

  function handleCancelar() {
    limparCampos();
    if (onCancelarEdicao) {
      onCancelarEdicao();
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>{leitorEditando ? "Editar Leitor" : "Novo Leitor"}</h3>

      {erroLocal && <p role="alert" style={{ color: "red" }}>{erroLocal}</p>}

      <div>
        <label htmlFor="leitor-nome">Nome: </label>
        <input
          id="leitor-nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome completo"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label htmlFor="leitor-email">E-mail: </label>
        <input
          id="leitor-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@exemplo.com"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label htmlFor="leitor-telefone">Telefone: </label>
        <input
          id="leitor-telefone"
          type="text"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="(00) 00000-0000"
        />
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "10px", marginTop: "12px" }}>
        <button type="submit">
          {leitorEditando ? "Salvar Alterações" : "Cadastrar Leitor"}
        </button>

        {leitorEditando && (
          <button
            type="button"
            onClick={handleCancelar}
            style={{ backgroundColor: "#6b7280" }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}