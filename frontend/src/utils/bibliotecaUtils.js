
export function filtrarLivros(lista, termo) {
  if (!Array.isArray(lista)) return [];
  if (!termo || !termo.trim()) return lista;

  const busca = termo.trim().toLowerCase();
  return lista.filter((livro) => {
    const titulo = (livro.titulo || "").toLowerCase();
    const autor = (livro.autor || "").toLowerCase();
    return titulo.includes(busca) || autor.includes(busca);
  });
}

export function validarLivro(livro) {
  if (!livro || typeof livro !== "object") {
    throw new Error("Dados do livro são obrigatórios.");
  }
  if (!livro.titulo || !livro.titulo.trim()) {
    throw new Error("O título do livro é obrigatório.");
  }
  if (!livro.autor || !livro.autor.trim()) {
    throw new Error("O autor do livro é obrigatório.");
  }
  if (livro.ano !== undefined && livro.ano !== "" && Number(livro.ano) <= 0) {
    throw new Error("O ano de publicação deve ser maior que zero.");
  }
  return true;
}


export function filtrarLeitores(lista, termo) {
  if (!Array.isArray(lista)) return [];
  if (!termo || !termo.trim()) return lista;

  const busca = termo.trim().toLowerCase();
  return lista.filter((leitor) => {
    const nome = (leitor.nome || "").toLowerCase();
    const email = (leitor.email || "").toLowerCase();
    return nome.includes(busca) || email.includes(busca);
  });
}


export function contarEmprestimosAtivos(emprestimos, leitorId) {
  if (!Array.isArray(emprestimos) || !leitorId) return 0;

  return emprestimos.filter((emp) => {
    const idLeitorEmp =
      emp.leitor?._id || emp.leitor?.id || emp.leitorId || emp.leitor;
    const estaAtivo = emp.status !== "devolvido" && !emp.dataDevolucao;
    return idLeitorEmp === leitorId && estaAtivo;
  }).length;
}