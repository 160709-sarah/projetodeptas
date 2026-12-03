import { useState } from "react";

//props
export default function EmprestimoForm({
  leitores,
  itensDisponiveis,
  emprestimos,
  onEmprestar,
}) {
  // estados
  const [leitorId, setLeitorId] = useState("");
  const [itemId, setItemId] = useState("");
  const [erroLocal, setErroLocal] = useState(null);

// regras de negocio
  const emprestimosAtivosDoLeitor = emprestimos.filter((emp) => {
    const idLeitorEmp =
      emp.leitor?._id || emp.leitor?.id || emp.leitorId || emp.leitor;
    const estaAtivo = emp.status !== "devolvido" && !emp.dataDevolucao;
    return idLeitorEmp === leitorId && estaAtivo;
  }).length;

  async function handleSubmit(e) {
    e.preventDefault();
    setErroLocal(null);
// V1
    if (!leitorId || !itemId) {
      setErroLocal("Selecione um leitor e um item para realizar o empréstimo.");
      return;
    }
// V2
    if (emprestimosAtivosDoLeitor >= 3) {
      setErroLocal("Este leitor já atingiu o limite máximo de 3 empréstimos ativos.");
      return;
    }

    const sucesso = await onEmprestar({ leitorId, itemId });
    if (sucesso) {

      // Limpeza dos campos
      setLeitorId("");
      setItemId("");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      {erroLocal && <p style={{ color: "red" }}>{erroLocal}</p>}

      <div>
        <label>Leitor: </label>
        <select value={leitorId} onChange={(e) => setLeitorId(e.target.value)}>
          <option value="">-- Selecione um leitor --</option>
          {leitores.map((leitor) => {
            const id = leitor._id || leitor.id;
            return (
              <option key={id} value={id}>
                {leitor.nome}
              </option>
            );
          })}
        </select>

        {leitorId && (
          <span style={{ marginLeft: "10px", fontSize: "0.9em" }}>
            (Empréstimos ativos: {emprestimosAtivosDoLeitor}/3)
          </span>
        )}
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Livro / Exemplar: </label>
        <select value={itemId} onChange={(e) => setItemId(e.target.value)}>
          <option value="">-- Selecione um item --</option>
          {itensDisponiveis.map((item) => {
            const id = item._id || item.id;
            const nomeExibicao =
              item.titulo || item.livro?.titulo || `Exemplar #${id}`;
            const indisponivel =
              item.disponivel === false || item.status === "emprestado";

            return (
              <option key={id} value={id} disabled={indisponivel}>
                {nomeExibicao} {indisponivel ? "(Emprestado)" : ""}
              </option>
            );
          })}
        </select>
      </div>

      <button
        type="submit"
        style={{ marginTop: "10px" }}
        disabled={emprestimosAtivosDoLeitor >= 3}
      >
        Registrar Empréstimo
      </button>
    </form>
  );
}