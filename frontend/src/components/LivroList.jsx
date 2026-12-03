export default function LivroList({ livros, onExcluir }) {
  if (livros.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <ul>
      {livros.map((livro) => {
        const id = livro._id || livro.id;
        return (
          <li key={id} style={{ marginBottom: "8px" }}>
            <strong>{livro.titulo}</strong> — {livro.autor}
            {livro.ano ? ` (${livro.ano})` : ""}
            {livro.isbn ? ` | ISBN: ${livro.isbn}` : ""}{" "}
            <button onClick={() => onExcluir(id)}>Excluir</button>
          </li>
        );
      })}
    </ul>
  );
}