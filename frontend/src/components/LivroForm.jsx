import { useEffect, useState } from "react";
import { validarLivro } from "../utils/bibliotecaUtils";

export default function LivroForm({ onSalvar, livroEditando, onCancelarEdicao }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [ano, setAno] = useState("");
  const [isbn, setIsbn] = useState("");
  const [erroLocal, setErroLocal] = useState(null);

  useEffect(() => {
    if (livroEditando) {
      setTitulo(livroEditando.titulo || "");
      setAutor(livroEditando.autor || "");
      setAno(livroEditando.ano ? String(livroEditando.ano) : "");
      setIsbn(livroEditando.isbn || "");
      setErroLocal(null);
    } else {
      limparCampos();
    }
  }, [livroEditando]);

  function limparCampos() {
    setTitulo("");
    setAutor("");
    setAno("");
    setIsbn("");
    setErroLocal(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErroLocal(null);

    const dadosLivro = {
      titulo: titulo.trim(),
      autor: autor.trim(),
      ano: ano ? Number(ano) : undefined,
      isbn: isbn.trim() || undefined,
    };

    try {
      validarLivro(dadosLivro);
    } catch (err) {
      setErroLocal(err.message);
      return;
    }

    const sucesso = await onSalvar(dadosLivro);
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
      <h3>{livroEditando ? "Editar Livro" : "Novo Livro"}</h3>

      {erroLocal && <p role="alert" style={{ color: "red" }}>{erroLocal}</p>}

      <div>
        <label htmlFor="livro-titulo">Título: </label>
        <input
          id="livro-titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título do livro"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label htmlFor="livro-autor">Autor: </label>
        <input
          id="livro-autor"
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Nome do autor"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label htmlFor="livro-ano">Ano: </label>
        <input
          id="livro-ano"
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          placeholder="Ex: 2024"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label htmlFor="livro-isbn">ISBN: </label>
        <input
          id="livro-isbn"
          type="text"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          placeholder="Código ISBN (opcional)"
        />
      </div>

      <div style={{ display: "flex", flexDirection: "row", gap: "10px", marginTop: "12px" }}>
        <button type="submit">
          {livroEditando ? "Salvar Alterações" : "Cadastrar Livro"}
        </button>

        {livroEditando && (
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