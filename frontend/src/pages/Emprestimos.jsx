import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut } from "../api/api";
import EmprestimoForm from "../components/EmprestimoForm";

export default function Emprestimos() {
  const [emprestimos, setEmprestimos] = useState([]);
  const [leitores, setLeitores] = useState([]);
  const [itensDisponiveis, setItensDisponiveis] = useState([]);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarDados() {
      try {
        setCarregando(true);
        const [dadosEmprestimos, dadosLeitores, dadosLivros] = await Promise.all([
          apiGet("/emprestimos", { signal: controller.signal }),
          apiGet("/leitores", { signal: controller.signal }),
          apiGet("/livros", { signal: controller.signal }),
        ]);

        setEmprestimos(Array.isArray(dadosEmprestimos) ? dadosEmprestimos : []);
        setLeitores(Array.isArray(dadosLeitores) ? dadosLeitores : []);
        setItensDisponiveis(Array.isArray(dadosLivros) ? dadosLivros : []);
        setErro(null);
      } catch (err) {
        if (err.name === "AbortError") return;
        setErro(`Erro ao carregar dados de empréstimos: ${err.message}`);
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();

    return () => controller.abort();
  }, []);

  async function handleEmprestar({ leitorId, itemId }) {
    try {
      setErro(null);
      const criado = await apiPost("/emprestimos", {
        leitorId,
        livroId: itemId,
        status: "ativo",
      });

      const leitorObj = leitores.find(
        (l) => String(l._id || l.id) === String(leitorId)
      );
      const itemObj = itensDisponiveis.find(
        (i) => String(i._id || i.id) === String(itemId)
      );

      const idUnico = Date.now();
      const novoEmprestimo = {
        ...(criado && typeof criado === "object" ? criado : {}),
        id: idUnico,
        _id: String(idUnico),
        leitorId: String(leitorId),
        livroId: String(itemId),
        leitor: leitorObj || leitorId,
        livro: itemObj,
        status: "ativo",
        dataDevolucao: null,
      };

      setEmprestimos((prev) => [...prev, novoEmprestimo]);
      setItensDisponiveis((prev) =>
        prev.map((item) =>
          String(item._id || item.id) === String(itemId)
            ? { ...item, disponivel: false, status: "emprestado" }
            : item
        )
      );

      return true;
    } catch (err) {
      setErro(`Erro ao registrar empréstimo: ${err.message}`);
      return false;
    }
  }

  async function handleDevolver(emp) {
    const id = emp._id || emp.id;
    const dataDevolucao = new Date().toISOString();

    try {
      setErro(null);
      await apiPut(`/emprestimos/${id}`, {
        status: "devolvido",
        dataDevolucao,
      });

      setEmprestimos((prev) =>
        prev.map((item) =>
          String(item._id || item.id) === String(id)
            ? { ...item, status: "devolvido", dataDevolucao }
            : item
        )
      );

      const idItem =
        emp.livro?._id ||
        emp.livro?.id ||
        emp.livroId ||
        emp.exemplar?._id ||
        emp.exemplar?.id ||
        emp.exemplarId;

      if (idItem) {
        setItensDisponiveis((prev) =>
          prev.map((item) =>
            String(item._id || item.id) === String(idItem)
              ? { ...item, disponivel: true, status: "disponivel" }
              : item
          )
        );
      }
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

            const leitorEncontrado = leitores.find(
              (l) =>
                String(l._id || l.id) ===
                String(emp.leitorId || emp.leitor?._id || emp.leitor)
            );
            const livroEncontrado = itensDisponiveis.find(
              (i) =>
                String(i._id || i.id) ===
                String(emp.livroId || emp.livro?._id || emp.livro)
            );

            const nomeLeitor =
              emp.leitor?.nome ||
              leitorEncontrado?.nome ||
              `Leitor #${emp.leitorId}`;
            const nomeLivro =
              emp.livro?.titulo ||
              livroEncontrado?.titulo ||
              `Livro #${emp.livroId}`;

            return (
              <li key={id}>
                <div>
                  <strong>{nomeLivro}</strong> — Leitor: {nomeLeitor} — Status:{" "}
                  <span
                    style={{
                      color: devolvido ? "#15803d" : "#d97706",
                      fontWeight: 600,
                    }}
                  >
                    {devolvido ? "Devolvido" : "Ativo"}
                  </span>
                </div>
                {!devolvido && (
                  <button
                    type="button"
                    onClick={() => handleDevolver(emp)}
                    style={{ backgroundColor: "#15803d" }}
                  >
                    Devolver
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}