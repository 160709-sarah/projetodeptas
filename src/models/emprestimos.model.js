const { ObjectId } = require('mongodb');
const { getDb } = require('../config/database');

const COLLECTION = 'emprestimos';

function idValido(id) {
  return ObjectId.isValid(id);
}

async function listarTodos() {
  return getDb().collection(COLLECTION).find().toArray();
}

async function buscarPorId(id) {
  return getDb().collection(COLLECTION).findOne({ _id: new ObjectId(id) });
}

async function contarAtivosPorLeitor(leitorId) {
  return getDb().collection(COLLECTION).countDocuments({
    leitorId: String(leitorId),
    status: 'ativo'
  });
}

async function criar(dados) {
  const resultado = await getDb().collection(COLLECTION).insertOne(dados);
  return { _id: resultado.insertedId, ...dados };
}

async function atualizar(id, dados) {
  await getDb().collection(COLLECTION).updateOne(
    { _id: new ObjectId(id) },
    { $set: dados }
  );
  return buscarPorId(id);
}

async function remover(id) {
  const doc = await buscarPorId(id);
  if (!doc) return null;
  await getDb().collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
  return doc;
}

module.exports = {
  idValido,
  listarTodos,
  buscarPorId,
  contarAtivosPorLeitor,
  criar,
  atualizar,
  remover
};