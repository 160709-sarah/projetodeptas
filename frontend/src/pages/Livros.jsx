import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "../api/api";
import LivroForm from "../components/LivroForm";
import LivroList from "../components/LivroList";
import { filtrarLivros } from "../utils/bibliotecaUtils";

export default function Livros() {
  const [livros, setLivros] = useState([]);
  const [livroEditando, setLivroEditando] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarLivros() {
      try {
        setCarregando(true);
        const dados = await apiGet("/livros", { signal: controller.signal });
        setLivros(Array.isArray(dados) ? dados : []);
        setErro(null);
      } catch (err) {
        if (err.name === "AbortError") return;
        setErro(`Erro ao carregar livros: ${err.message}`);
      } finally {
        setCarregando(false);
      }
    }

    carregarLivros();

    return () => controller.abort();
  }, []);

  async function handleSalvarLivro(dadosLivro) {
    try {
      setErro(null);

      if (livroEditando) {
        // RF03: PUT /{id} e atualiza a lista via map
        const id = livroEditando._id || livroEditando.id;
        const atualizado = await apiPut(`/livros/${id}`, dadosLivro);
        const itemFinal =
          atualizado && typeof atualizado === "object"
            ? { ...livroEditando, ...dadosLivro, ...atualizado }
            : { ...livroEditando, ...dadosLivro };

        setLivros((prev) =>
          prev.map((item) => ((item._id || item.id) === id ? itemFinal : item))
        );
        setLivroEditando(null);
      } else {
        // RF02: POST e atualiza a lista via estado sem refazer GET
        const criado = await apiPost("/livros", dadosLivro);
        const idUnico = Date.now();
        const novoItem = {
          ...(criado && typeof criado === "object" ? criado : dadosLivro),
          id: idUnico,
          _id: String(idUnico),
        };

        setLivros((prev) => [...prev, novoItem]);
      }

      return true;
    } catch (err) {
      setErro(`Erro ao salvar livro: ${err.message}`);
      return false;
    }
  }

  async function handleExcluir(id) {
    try {
      setErro(null);
      await apiDelete(`/livros/${id}`);

      setLivros((prev) => prev.filter((item) => (item._id || item.id) !== id));

      if (livroEditando && (livroEditando._id || livroEditando.id) === id) {
        setLivroEditando(null);
      }
    } catch (err) {
      setErro(`Erro ao excluir livro: ${err.message}`);
    }
  }

  const livrosFiltrados = filtrarLivros(livros, termoBusca);

  if (carregando) return <p>Carregando livros...</p>;

  return (
    <div>
      <h2>Gerenciamento de Livros</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <LivroForm
        onSalvar={handleSalvarLivro}
        livroEditando={livroEditando}
        onCancelarEdicao={() => setLivroEditando(null)}
      />

      <div style={{ margin: "20px 0 12px" }}>
        <label htmlFor="busca-livros">Buscar no acervo: </label>
        <input
          id="busca-livros"
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Filtrar por título ou autor..."
          style={{ width: "100%", marginTop: "6px" }}
        />
      </div>

      <h3>Acervo Cadastrado ({livrosFiltrados.length})</h3>
      <LivroList
        livros={livrosFiltrados}
        onEditar={(livro) => setLivroEditando(livro)}
        onExcluir={handleExcluir}
      />
    </div>
  );
}