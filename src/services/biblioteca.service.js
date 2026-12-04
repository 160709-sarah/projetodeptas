const livrosModel = require('../models/livro.model');
const leitoresModel = require('../models/leitores.model');
const exemplaresModel = require('../models/exemplares.model');
const emprestimosModel = require('../models/emprestimos.model');

function criarErro(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function formatarDocumento(doc) {
  if (!doc) return null;
  const { _id, ...resto } = doc;
  return { id: _id.toString(), ...resto };
}

// ==================== LIVROS ====================
async function listarLivros() {
  const livros = await livrosModel.listarTodos();
  return livros.map(formatarDocumento);
}

async function criarLivro(dados) {
  const { titulo, autor, ano, isbn } = dados;

  if (!titulo || !autor) {
    throw criarErro('Os campos titulo e autor são obrigatórios.', 400);
  }

  const novoLivro = {
    titulo: String(titulo).trim(),
    autor: String(autor).trim(),
    ano: ano ? Number(ano) : null,
    isbn: isbn ? String(isbn).trim() : null
  };

  const criado = await livrosModel.criar(novoLivro);
  return formatarDocumento(criado);
}

async function atualizarLivro(id, dados) {
  if (!livrosModel.idValido(id)) {
    throw criarErro('ID de livro inválido.', 400);
  }

  const livroExistente = await livrosModel.buscarPorId(id);
  if (!livroExistente) {
    throw criarErro('Livro não encontrado.', 404);
  }

  const atualizacao = {};
  if (dados.titulo !== undefined) atualizacao.titulo = String(dados.titulo).trim();
  if (dados.autor !== undefined) atualizacao.autor = String(dados.autor).trim();
  if (dados.ano !== undefined) atualizacao.ano = dados.ano ? Number(dados.ano) : null;
  if (dados.isbn !== undefined) atualizacao.isbn = dados.isbn ? String(dados.isbn).trim() : null;

  const atualizado = await livrosModel.atualizar(id, atualizacao);
  return formatarDocumento(atualizado);
}

async function removerLivro(id) {
  if (!livrosModel.idValido(id)) {
    throw criarErro('ID de livro inválido.', 400);
  }

  const removido = await livrosModel.remover(id);
  if (!removido) {
    throw criarErro('Livro não encontrado.', 404);
  }

  return formatarDocumento(removido);
}

// ==================== LEITORES ====================
async function listarLeitores() {
  const leitores = await leitoresModel.listarTodos();
  return leitores.map(formatarDocumento);
}

async function criarLeitor(dados) {
  const { nome, email, telefone } = dados;

  if (!nome || !email) {
    throw criarErro('Os campos nome e email são obrigatórios.', 400);
  }

  const novoLeitor = {
    nome: String(nome).trim(),
    email: String(email).trim(),
    telefone: telefone ? String(telefone).trim() : null
  };

  const criado = await leitoresModel.criar(novoLeitor);
  return formatarDocumento(criado);
}

async function atualizarLeitor(id, dados) {
  if (!leitoresModel.idValido(id)) {
    throw criarErro('ID de leitor inválido.', 400);
  }

  const leitorExistente = await leitoresModel.buscarPorId(id);
  if (!leitorExistente) {
    throw criarErro('Leitor não encontrado.', 404);
  }

  const atualizacao = {};
  if (dados.nome !== undefined) atualizacao.nome = String(dados.nome).trim();
  if (dados.email !== undefined) atualizacao.email = String(dados.email).trim();
  if (dados.telefone !== undefined) atualizacao.telefone = dados.telefone ? String(dados.telefone).trim() : null;

  const atualizado = await leitoresModel.atualizar(id, atualizacao);
  return formatarDocumento(atualizado);
}

async function removerLeitor(id) {
  if (!leitoresModel.idValido(id)) {
    throw criarErro('ID de leitor inválido.', 400);
  }

  const removido = await leitoresModel.remover(id);
  if (!removido) {
    throw criarErro('Leitor não encontrado.', 404);
  }

  return formatarDocumento(removido);
}

// ==================== EXEMPLARES ====================
async function listarExemplares() {
  const exemplares = await exemplaresModel.listarTodos();
  return exemplares.map(formatarDocumento);
}

async function criarExemplar(dados) {
  const { livroId, codigo, status } = dados;

  if (!livroId || !codigo) {
    throw criarErro('Os campos livroId e codigo são obrigatórios.', 400);
  }

  if (!livrosModel.idValido(livroId)) {
    throw criarErro('livroId inválido.', 400);
  }

  const livro = await livrosModel.buscarPorId(livroId);
  if (!livro) {
    throw criarErro('Livro informado não encontrado.', 404);
  }

  const novoExemplar = {
    livroId: String(livroId),
    codigo: String(codigo).trim(),
    status: status || 'disponivel'
  };

  const criado = await exemplaresModel.criar(novoExemplar);
  return formatarDocumento(criado);
}

async function atualizarExemplar(id, dados) {
  if (!exemplaresModel.idValido(id)) {
    throw criarErro('ID de exemplar inválido.', 400);
  }

  const exemplarExistente = await exemplaresModel.buscarPorId(id);
  if (!exemplarExistente) {
    throw criarErro('Exemplar não encontrado.', 404);
  }

  const atualizacao = {};
  if (dados.livroId !== undefined) {
    if (!livrosModel.idValido(dados.livroId)) {
      throw criarErro('livroId inválido.', 400);
    }
    atualizacao.livroId = String(dados.livroId);
  }
  if (dados.codigo !== undefined) atualizacao.codigo = String(dados.codigo).trim();
  if (dados.status !== undefined) atualizacao.status = String(dados.status).trim();

  const atualizado = await exemplaresModel.atualizar(id, atualizacao);
  return formatarDocumento(atualizado);
}

async function removerExemplar(id) {
  if (!exemplaresModel.idValido(id)) {
    throw criarErro('ID de exemplar inválido.', 400);
  }

  const removido = await exemplaresModel.remover(id);
  if (!removido) {
    throw criarErro('Exemplar não encontrado.', 404);
  }

  return formatarDocumento(removido);
}

// ==================== EMPRÉSTIMOS ====================
async function listarEmprestimos() {
  const emprestimos = await emprestimosModel.listarTodos();
  return emprestimos.map(formatarDocumento);
}

async function criarEmprestimo(dados) {
  const { leitorId, exemplarId, dataEmprestimo, dataDevolucaoPrevista } = dados;

  if (!leitorId || !exemplarId) {
    throw criarErro('Os campos leitorId e exemplarId são obrigatórios.', 400);
  }

  if (!leitoresModel.idValido(leitorId) || !exemplaresModel.idValido(exemplarId)) {
    throw criarErro('leitorId ou exemplarId inválido.', 400);
  }

  const leitor = await leitoresModel.buscarPorId(leitorId);
  if (!leitor) {
    throw criarErro('Leitor não encontrado.', 404);
  }

  const exemplar = await exemplaresModel.buscarPorId(exemplarId);
  if (!exemplar) {
    throw criarErro('Exemplar não encontrado.', 404);
  }

  if (exemplar.status !== 'disponivel') {
    throw criarErro('Este exemplar não está disponível para empréstimo.', 400);
  }

  const ativosDoLeitor = await emprestimosModel.contarAtivosPorLeitor(leitorId);
  if (ativosDoLeitor >= 3) {
    throw criarErro('O leitor já atingiu o limite máximo de 3 empréstimos ativos.', 400);
  }

  const novoEmprestimo = {
    leitorId: String(leitorId),
    exemplarId: String(exemplarId),
    dataEmprestimo: dataEmprestimo || new Date().toISOString().split('T')[0],
    dataDevolucaoPrevista: dataDevolucaoPrevista || null,
    dataDevolucaoReal: null,
    status: 'ativo'
  };

  const criado = await emprestimosModel.criar(novoEmprestimo);
  await exemplaresModel.atualizar(exemplarId, { status: 'emprestado' });

  return formatarDocumento(criado);
}

async function devolverEmprestimo(id) {
  if (!emprestimosModel.idValido(id)) {
    throw criarErro('ID de empréstimo inválido.', 400);
  }

  const emprestimo = await emprestimosModel.buscarPorId(id);
  if (!emprestimo) {
    throw criarErro('Empréstimo não encontrado.', 404);
  }

  if (emprestimo.status === 'devolvido') {
    throw criarErro('Este empréstimo já foi devolvido.', 400);
  }

  const atualizado = await emprestimosModel.atualizar(id, {
    status: 'devolvido',
    dataDevolucaoReal: new Date().toISOString().split('T')[0]
  });

  await exemplaresModel.atualizar(emprestimo.exemplarId, { status: 'disponivel' });

  return formatarDocumento(atualizado);
}

async function removerEmprestimo(id) {
  if (!emprestimosModel.idValido(id)) {
    throw criarErro('ID de empréstimo inválido.', 400);
  }

  const removido = await emprestimosModel.remover(id);
  if (!removido) {
    throw criarErro('Empréstimo não encontrado.', 404);
  }

  if (removido.status === 'ativo') {
    await exemplaresModel.atualizar(removido.exemplarId, { status: 'disponivel' });
  }

  return formatarDocumento(removido);
}

module.exports = {
  listarLivros,
  criarLivro,
  atualizarLivro,
  removerLivro,
  listarLeitores,
  criarLeitor,
  atualizarLeitor,
  removerLeitor,
  listarExemplares,
  criarExemplar,
  atualizarExemplar,
  removerExemplar,
  listarEmprestimos,
  criarEmprestimo,
  devolverEmprestimo,
  removerEmprestimo
};