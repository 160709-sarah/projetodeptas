import { useEffect, useState } from "react";
import { apiGet, apiPost, apiDelete } from "../api/api";
import UsuarioForm from "../components/UsuarioForm";

export default function Leitores() {
  const [leitores, setLeitores] = useState([]);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  async function carregarLeitores() {
    try {
      setCarregando(true);
      const dados = await apiGet("/leitores");
      setLeitores(dados);
      setErro(null);
    } catch (err) {
      setErro(`Erro ao carregar leitores: ${err.message}`);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarLeitores();
  }, []);

  async function handleCadastrarLeitor(novoLeitor) {
    try {
      await apiPost("/leitores", novoLeitor);
      await carregarLeitores();
      return true;
    } catch (err) {
      setErro(`Erro ao cadastrar leitor: ${err.message}`);
      return false;
    }
  }

  async function handleExcluir(id) {
    try {
      await apiDelete(`/leitores/${id}`);
      carregarLeitores();
    } catch (err) {
      setErro(`Erro ao excluir leitor: ${err.message}`);
    }
  }

  if (carregando) return <p>Carregando leitores...</p>;

  return (
    <div>
      <h2>Gerenciamento de Leitores</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <UsuarioForm onSalvar={handleCadastrarLeitor} />

      <h3>Leitores Cadastrados</h3>
      {leitores.length === 0 ? (
        <p>Nenhum leitor cadastrado.</p>
      ) : (
        <ul>
          {leitores.map((leitor) => {
            const id = leitor._id || leitor.id;
            return (
              <li key={id} style={{ marginBottom: "8px" }}>
                <strong>{leitor.nome}</strong> — {leitor.email}
                {leitor.telefone ? ` (${leitor.telefone})` : ""}{" "}
                <button onClick={() => handleExcluir(id)}>Excluir</button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}