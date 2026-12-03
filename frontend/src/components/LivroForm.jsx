import { useState } from "react";

export default function LivroForm({ onSalvar }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [ano, setAno] = useState("");
  const [isbn, setIsbn] = useState("");
  const [erroLocal, setErroLocal] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErroLocal(null);

    if (!titulo.trim() || !autor.trim()) {
      setErroLocal("Preencha pelo menos o título e o autor do livro.");
      return;
    }

    const sucesso = await onSalvar({
      titulo: titulo.trim(),
      autor: autor.trim(),
      ano: ano ? Number(ano) : undefined,
      isbn: isbn.trim() || undefined,
    });

    if (sucesso) {
      setTitulo("");
      setAutor("");
      setAno("");
      setIsbn("");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      {erroLocal && <p style={{ color: "red" }}>{erroLocal}</p>}

      <div>
        <label>Título: </label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título do livro"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Autor: </label>
        <input
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Nome do autor"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Ano: </label>
        <input
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          placeholder="Ex: 2024"
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>ISBN: </label>
        <input
          type="text"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          placeholder="Código ISBN (opcional)"
        />
      </div>

      <button type="submit" style={{ marginTop: "10px" }}>
        Cadastrar Livro
      </button>
    </form>
  );
}