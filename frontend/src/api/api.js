export const BASE_URL = "https://jsonplaceholder.typicode.com";

//Traduz códigos de status HTTP em mensagens amigáveis para a interface

function interpretarErroHttp(status, corpoErro) {
  if (corpoErro?.message) {
    return corpoErro.message;
  }
  if (status === 400) return "Dados inválidos enviados na requisição.";
  if (status === 404) return "Item não encontrado.";
  if (status === 500) return "Erro interno no servidor.";
  return `Erro na requisição (Status ${status})`;
}

//Converte as rotas da biblioteca para os recursos do JSONPlaceholder
function mapearEndpoint(endpoint) {
  if (endpoint.startsWith("/livros")) {
    return endpoint.replace("/livros", "/posts");
  }
  if (endpoint.startsWith("/leitores")) {
    return endpoint.replace("/leitores", "/users");
  }
  if (endpoint.startsWith("/emprestimos")) {
    return endpoint.replace("/emprestimos", "/todos");
  }
  return endpoint;
}

// Mapeia os campos em inglês da API para os campos do nosso domínio
function adaptarDadosRecebidos(endpoint, dados) {
  if (!dados) return dados;

  if (endpoint.startsWith("/livros")) {
    const mapearLivro = (item) => ({
      id: item.id,
      _id: String(item.id),
      titulo: item.titulo || item.title || "Livro sem título",
      autor: item.autor || `Autor #${item.userId || 1}`,
      ano: item.ano || 2020 + (Number(item.id || 1) % 6),
      isbn: item.isbn || `978-85-${String(item.id || 100).padStart(4, "0")}`,
    });
    return Array.isArray(dados) ? dados.slice(0, 8).map(mapearLivro) : mapearLivro(dados);
  }

  if (endpoint.startsWith("/leitores")) {
    const mapearLeitor = (item) => ({
      id: item.id,
      _id: String(item.id),
      nome: item.nome || item.name || "Leitor",
      email: item.email || "leitor@exemplo.com",
      telefone: item.telefone || item.phone || "",
    });
    return Array.isArray(dados) ? dados.slice(0, 6).map(mapearLeitor) : mapearLeitor(dados);
  }

  if (endpoint.startsWith("/emprestimos")) {
    const mapearEmprestimo = (item) => ({
      id: item.id,
      _id: String(item.id),
      leitorId: String(item.leitorId || item.userId || "1"),
      livroId: String(item.livroId || item.id || "1"),
      status: item.status || (item.completed ? "devolvido" : "ativo"),
      dataDevolucao: item.dataDevolucao || (item.completed ? "2026-11-20T12:00:00.000Z" : null),
    });
    return Array.isArray(dados) ? dados.slice(0, 5).map(mapearEmprestimo) : mapearEmprestimo(dados);
  }

  return dados;
}

async function tratarResposta(response, endpointOriginal) {
  let dados = null;
  try {
    dados = await response.json();
  } catch {
    dados = null;
  }

  if (!response.ok) {
    throw new Error(interpretarErroHttp(response.status, dados));
  }
// Mapeia os campos em inglês da API para os campos do nosso domínio
  return adaptarDadosRecebidos(endpointOriginal, dados);
}

export async function apiGet(endpoint, options = {}) {
  const urlReal = `${BASE_URL}${mapearEndpoint(endpoint)}`;
  const response = await fetch(urlReal, {
    method: "GET",
    signal: options.signal,
  });
  return tratarResposta(response, endpoint);
}

export async function apiPost(endpoint, body) {
  const urlReal = `${BASE_URL}${mapearEndpoint(endpoint)}`;

  const payload = {
    userId: 1,
    title: body.titulo || body.nome || "Registro",
    body: body.autor || body.email || "",
    ...body,
  };

  const response = await fetch(urlReal, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return tratarResposta(response, endpoint);
}

export async function apiPut(endpoint, body) {
  const idMatch = endpoint.match(/\/(\d+)$/);
  if (idMatch && Number(idMatch[1]) > 100) {
    return { ...body, id: Number(idMatch[1]), _id: String(idMatch[1]) };
  }

  const urlReal = `${BASE_URL}${mapearEndpoint(endpoint)}`;
  const payload = {
    userId: 1,
    title: body.titulo || body.nome || "Registro atualizado",
    body: body.autor || body.email || "",
    ...body,
  };

  const response = await fetch(urlReal, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return tratarResposta(response, endpoint);
}

export async function apiDelete(endpoint) {
  const idMatch = endpoint.match(/\/(\d+)$/);
  if (idMatch && Number(idMatch[1]) > 100) {
    return { deleted: true, id: Number(idMatch[1]) };
  }

  const urlReal = `${BASE_URL}${mapearEndpoint(endpoint)}`;
  const response = await fetch(urlReal, {
    method: "DELETE",
  });
  return tratarResposta(response, endpoint);
}