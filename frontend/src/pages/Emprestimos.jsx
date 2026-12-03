import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut } from "../api/api";
import EmprestimoForm from "../components/EmprestimoForm";

export default function Emprestimos() {
  const [emprestimos, setEmprestimos] = useState([]);
  const [leitores, setLeitores] = useState([]);
  const [itensDisponiveis, setItensDisponiveis] = useState([]);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  async function carregarDados() {
    try {
      setCarregando(true);
      const [dadosEmprestimos, dadosLeitores] = await Promise.all([
        apiGet("/emprestimos"),
        apiGet("/leitores"),
      ]);

      setEmprestimos(dadosEmprestimos);
      setLeitores(dadosLeitores);

      try {
        const dadosExemplares = await apiGet("/exemplares");
        setItensDisponiveis(dadosExemplares);
      } catch {
        const dadosLivros = await apiGet("/livros");
        setItensDisponiveis(dadosLivros);
      }

      setErro(null);
    } catch (err) {
      setErro(`Erro ao carregar dados de empréstimos: ${err.message}`);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function handleEmprestar({ leitorId, itemId }) {
    try {
      await apiPost("/emprestimos", {
        leitor: leitorId,
        leitorId,
        exemplar: itemId,
        exemplarId: itemId,
        livroId: itemId,
      });
      await carregarDados();
      return true;
    } catch (err) {
      setErro(`Erro ao registrar empréstimo: ${err.message}`);
      return false;
    }
  }

  async function handleDevolver(id) {
    try {
      await apiPut(`/emprestimos/${id}`, {
        status: "devolvido",
        dataDevolucao: new Date().toISOString(),
      });
      carregarDados();
    } catch (err) {
      setErro(`Erro ao registrar devolução: ${err.message}`);
    }
  }

  if (carregando) return <p>Carregando empréstimos...</p>;

  return (
    <div>
      <h2>Gerenciamento de Empréstimos</h2>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <EmprestimoForm
        leitores={leitores}
        itensDisponiveis={itensDisponiveis}
        emprestimos={emprestimos}
        onEmprestar={handleEmprestar}
      />

      <h3>Histórico e Empréstimos Ativos</h3>
      {emprestimos.length === 0 ? (
        <p>Nenhum empréstimo registrado.</p>
      ) : (
        <ul>
          {emprestimos.map((emp) => {
            const id = emp._id || emp.id;
            const devolvido =
              emp.status === "devolvido" || Boolean(emp.dataDevolucao);
            const nomeLeitor = emp.leitor?.nome || emp.leitorId || "Leitor";
            const nomeLivro =
              emp.exemplar?.livro?.titulo ||
              emp.livro?.titulo ||
              emp.exemplarId ||
              emp.livroId ||
              "Item";

            return (
              <li key={id} style={{ marginBottom: "10px" }}>
                <strong>{nomeLivro}</strong> — Leitor: {nomeLeitor} — Status:{" "}
                <span style={{ color: devolvido ? "green" : "orange" }}>
                  {devolvido ? "Devolvido" : "Ativo"}
                </span>{" "}
                {!devolvido && (
                  <button onClick={() => handleDevolver(id)}>Devolver</button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}