import { useEffect, useState } from "react";
import { apiGet, apiPost, apiDelete } from "../api/api";
import LivroForm from "../components/LivroForm";
import LivroList from "../components/LivroList";

export default function Livros() {
  const [livros, setLivros] = useState([]);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  async function carregarLivros() {
    try {
      setCarregando(true);
      const dados = await apiGet("/livros");
      setLivros(dados);
      setErro(null);
    } catch (err) {
      setErro(`Erro ao carregar livros: ${err.message}`);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  async function handleCadastrarLivro(novoLivro) {
    try {
      await apiPost("/livros", novoLivro);
      await carregarLivros();
      return true;
    } catch (err) {
      setErro(`Erro ao cadastrar livro: ${err.message}`);
      return false;
    }
  }

  async function handleExcluir(id) {
    try {
      await apiDelete(`/livros/${id}`);
      carregarLivros();
    } catch (err) {
      setErro(`Erro ao excluir livro: ${err.message}`);
    }
  }

  if (carregando) return <p>Carregando livros...</p>;

  return (
    <div>
      <h2>Gerenciamento de Livros</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <LivroForm onSalvar={handleCadastrarLivro} />

      <h3>Acervo Cadastrado</h3>
      <LivroList livros={livros} onExcluir={handleExcluir} />
    </div>
  );
}