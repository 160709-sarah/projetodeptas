import * as livrosModel from '../models/emprestimos.model.js';
import * as leitoresModel from '../models/leitores.model.js';
import * as exemplaresModel from '../models/exemplares.model.js';
import * as emprestimosModel from '../models/livro.model.js';


function paraFormatoDaApi(documento) {
 if (!documento) return null;
 const {_id, ...resto} = documento;
 return{
  id: _id.toHexString(),
  ...resto
 };
}

function criarErro(mensagem, status) {
  const erro = new Error(mensagem);
  erro.status = status;
  return erro;
}

// livros

 async function listarLivros() {
  const documentos = await livrosModel.buscarTodas();
  return documentos.map(paraFormatoDaApi);
}

async function criarLivro({ titulo, autor}) {
  if (!titulo || !autor) {
    throw criarErro('Título e autor são obrigatórios.', 400);
  }
  const novoLivro = await livrosModel.criar({ titulo, autor });
  return paraFormatoDaApi(novoLivro);
}

async function atualizarLivro(id, { titulo, autor }) {
  const livroAtual = await livrosModel.buscarPorId(id);
  if (!livroAtual) {
    throw criarErro('Livro não encontrado.', 404);
  }

  const dadosAtualizados = {
    titulo: titulo || livroAtual.titulo,
    autor: autor || livroAtual.autor
  };
  const atualizado = await livrosModel.atualizar(id, dadosAtualizados);
  return paraFormatoDaApi(atualizado);
}

async function removerLivro(id) {
  const livro = await livrosModel.buscarPorId(id);
  if (!livro) {
    throw criarErro('Livro não encontrado.', 404);
  }
  await livrosModel.remover(id);
  return paraFormatoDaApi(livro);
}

// leitores


async function listarLeitores() {
  const documentos = await leitoresModel.buscarTodas();
  return documentos.map(paraFormatoDaApi);
}

async function criarLeitor({ nome, email }) {
  if (!nome || !email) {
    throw criarErro('Nome e email são obrigatórios.', 400);
  }
  const novoLeitor = await leitoresModel.criar({ nome, email });
  return paraFormatoDaApi(novoLeitor);
}

async function atualizarLeitor(id, { nome, email }) {
  const leitorAtual = await leitoresModel.buscarPorId(id);
  if (!leitorAtual) {
    throw criarErro('Leitor não encontrado.', 404);
  }

  const dadosAtualizados = {
    nome: nome || leitorAtual.nome,
    email: email || leitorAtual.email
  };

  const atualizado = await leitoresModel.atualizar(id, dadosAtualizados);
  return paraFormatoDaApi(atualizado);
}

async function removerLeitor(id) {
  const leitor = await leitoresModel.buscarPorId(id);
  if (!leitor) {
    throw criarErro('Leitor não encontrado.', 404);
  }
  await leitoresModel.remover(id);
  return paraFormatoDaApi(leitor);
}

//exemplares

 async function listarExemplares() {
  const documentos = await exemplaresModel.buscarTodas();
  return documentos.map(paraFormatoDaApi);
}

async function criarExemplar({ livroId, status, localizacao }) {
  if (!livroId || !status || !localizacao) {
    throw criarErro('Livro, status e localização são obrigatórios.', 400);
  }
  const novoExemplar = await exemplaresModel.criar({ livroId, status, localizacao });
  return paraFormatoDaApi(novoExemplar);
}

async function atualizarExemplar(id, { livroId, status, localizacao }) {
  const exemplarAtual = await exemplaresModel.buscarPorId(id);
  if (!exemplarAtual) {
    throw criarErro('Exemplar não encontrado.', 404);
  }
  const dadosAtualizados = {
    livroId: livroId || exemplarAtual.livroId,
    status: status || exemplarAtual.status,
    localizacao: localizacao || exemplarAtual.localizacao
  };

  const atualizado = await exemplaresModel.atualizar(id, dadosAtualizados);
  return paraFormatoDaApi(atualizado);
}

async function removerExemplar(id) {
  const exemplar = await exemplaresModel.buscarPorId(id);
  if (!exemplar) {
    throw criarErro('Exemplar não encontrado.', 404);
  }
  await exemplaresModel.remover(id);
  return paraFormatoDaApi(exemplar);
}

// emprestimos

async function listarEmprestimos() {
  const documentos = await emprestimosModel.buscarTodas();
  return documentos.map(paraFormatoDaApi);
}

async function criarEmprestimo({ leitorId, exemplarId, livroId }) {
 if (!leitorId || !exemplarId || !livroId) {
  throw criarErro('Leitor, exemplar e livro são obrigatórios.', 400);
 }

 const emprestimosAtivosLeitor = await emprestimosModel.contarAtivosPorLeitor(leitorId);
 if (emprestimosAtivosLeitor >= 3) {
  throw criarErro('O leitor já possui 3 empréstimos ativos.', 400);
 }

 const emprestimosAtivos = await emprestimosModel.buscarAtivosPorLeitor(leitorId);
 if (emprestimosAtivos>= 3) {
  throw criarErro('O leitor já possui 3 empréstimos ativos.', 400);
 }

 const exemplarEmprestado = await emprestimosModel.buscarAtivosPorExemplar(exemplarId);
 if (exemplarEmprestado) {
  throw criarErro('O exemplar já está emprestado.', 400);
 }

 const novoEmprestimo = await emprestimosModel.criar({ leitorId, exemplarId, livroId, dataEmprestimo: new Date(), dataDevolucao: null });
 return paraFormatoDaApi(novoEmprestimo);
}

async function devolverEmprestimo(id) {
  const emprestimo = await emprestimosModel.buscarPorId(id);
  if (!emprestimo) {
    throw criarErro('Empréstimo não encontrado.', 404);
  }

  if(!emprestimo){
    throw criarErro('Empréstimo não encontrado.', 404);
  }

  if (emprestimo.dataDevolucao !== null) {
    throw criarErro('O empréstimo já foi devolvido.', 400);
  }

  const atualizado = await emprestimosModel.atualizar(id, { dataDevolucao: new Date().toISOString().split('T')[0] });
  return paraFormatoDaApi(atualizado);
}

async function removerEmprestimo(id) {
  const emprestimo = await emprestimosModel.buscarPorId(id);
  if (!emprestimo) {
    throw criarErro('Empréstimo não encontrado.', 404);
  }
  await emprestimosModel.remover(id);
  return paraFormatoDaApi(emprestimo);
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
}