export default function LivroList({ livros, onEditar, onExcluir }) {
  if (livros.length === 0) {
    return <p>Nenhum livro encontrado.</p>;
  }

  return (
    <ul>
      {livros.map((livro) => {
        const id = livro._id || livro.id;
        return (
          <li key={id}>
            <div>
              <strong>{livro.titulo}</strong> — {livro.autor}
              {livro.ano ? ` (${livro.ano})` : ""}
              {livro.isbn ? ` | ISBN: ${livro.isbn}` : ""}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={() => onEditar(livro)}
                style={{ backgroundColor: "#15803d" }}
              >
                Editar
              </button>
              <button type="button" onClick={() => onExcluir(id)}>
                Excluir
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}