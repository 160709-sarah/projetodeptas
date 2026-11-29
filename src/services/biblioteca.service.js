import * as livrosModel from '../models/livros.model.js';
import * as leitoresModel from '../models/leitores.model.js';
import * as exemplaresModel from '../models/exemplares.model.js';
import * as emprestimosModel from '../models/emprestimos.model.js';


function paraFormatoDaApi(documento) {
  return {
    id: documento._id.toHexString(),
    ...documento
  };
}

export async function listarLivros() {
  const documentos = await livrosModel.buscarTodas();

  return documentos.map(paraFormatoDaApi);
}

export async function listarLeitores() {
  const documentos = await leitoresModel.buscarTodas();

  return documentos.map(paraFormatoDaApi);
}

export async function listarExemplares() {
  const documentos = await exemplaresModel.buscarTodas();

  return documentos.map(paraFormatoDaApi);
}

export async function listarEmprestimos() {
  const documentos = await emprestimosModel.buscarTodas();

  return documentos.map(paraFormatoDaApi);
}