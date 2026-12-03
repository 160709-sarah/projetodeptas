import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "../api/api";
import UsuarioForm from "../components/UsuarioForm";
import { filtrarLeitores } from "../utils/bibliotecaUtils";

export default function Leitores() {
  const [leitores, setLeitores] = useState([]);
  const [leitorEditando, setLeitorEditando] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarLeitores() {
      try {
        setCarregando(true);
        const dados = await apiGet("/leitores", { signal: controller.signal });
        setLeitores(Array.isArray(dados) ? dados : []);
        setErro(null);
      } catch (err) {
        if (err.name === "AbortError") return;
        setErro(`Erro ao carregar leitores: ${err.message}`);
      } finally {
        setCarregando(false);
      }
    }

    carregarLeitores();

    return () => controller.abort();
  }, []);

  async function handleSalvarLeitor(dadosLeitor) {
    try {
      setErro(null);

      if (leitorEditando) {
        const id = leitorEditando._id || leitorEditando.id;
        const atualizado = await apiPut(`/leitores/${id}`, dadosLeitor);
        const itemFinal =
          atualizado && typeof atualizado === "object"
            ? { ...leitorEditando, ...dadosLeitor, ...atualizado }
            : { ...leitorEditando, ...dadosLeitor };

        setLeitores((prev) =>
          prev.map((item) => ((item._id || item.id) === id ? itemFinal : item))
        );
        setLeitorEditando(null);
      } else {
        const criado = await apiPost("/leitores", dadosLeitor);
        const idUnico = Date.now();
        const novoItem = {
          ...(criado && typeof criado === "object" ? criado : dadosLeitor),
          id: idUnico,
          _id: String(idUnico),
        };

        setLeitores((prev) => [...prev, novoItem]);
      }

      return true;
    } catch (err) {
      setErro(`Erro ao salvar leitor: ${err.message}`);
      return false;
    }
  }

  async function handleExcluir(id) {
    try {
      setErro(null);
      await apiDelete(`/leitores/${id}`);
      setLeitores((prev) => prev.filter((item) => (item._id || item.id) !== id));

      if (leitorEditando && (leitorEditando._id || leitorEditando.id) === id) {
        setLeitorEditando(null);
      }
    } catch (err) {
      setErro(`Erro ao excluir leitor: ${err.message}`);
    }
  }

  const leitoresFiltrados = filtrarLeitores(leitores, termoBusca);

  if (carregando) return <p>Carregando leitores...</p>;

  return (
    <div>
      <h2>Gerenciamento de Leitores</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <UsuarioForm
        onSalvar={handleSalvarLeitor}
        leitorEditando={leitorEditando}
        onCancelarEdicao={() => setLeitorEditando(null)}
      />

      <div style={{ margin: "20px 0 12px" }}>
        <label htmlFor="busca-leitores">Buscar leitor: </label>
        <input
          id="busca-leitores"
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Filtrar por nome ou e-mail..."
          style={{ width: "100%", marginTop: "6px" }}
        />
      </div>

      <h3>Leitores Cadastrados ({leitoresFiltrados.length})</h3>
      {leitoresFiltrados.length === 0 ? (
        <p>Nenhum leitor encontrado.</p>
      ) : (
        <ul>
          {leitoresFiltrados.map((leitor) => {
            const id = leitor._id || leitor.id;
            return (
              <li key={id}>
                <div>
                  <strong>{leitor.nome}</strong> — {leitor.email}
                  {leitor.telefone ? ` (${leitor.telefone})` : ""}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => setLeitorEditando(leitor)}
                    style={{ backgroundColor: "#15803d" }}
                  >
                    Editar
                  </button>
                  <button type="button" onClick={() => handleExcluir(id)}>
                    Excluir
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}