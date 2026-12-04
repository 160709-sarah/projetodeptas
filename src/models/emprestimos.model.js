const { ObjectId } = require('mongodb');
const { obterBanco } = require('../config/database');

function colecao() {
    return obterBanco().collection('emprestimos');
}

async function buscarTodas() {
    return await colecao().find().toArray();
}

async function buscarPorId(id) {
    if (!ObjectId.isValid(id)) return null;
    return await colecao().findOne({ _id: new ObjectId(id) }); 
}

async function contarAtivosPorLeitor(leitorId) {
    return await colecao().countDocuments({
        leitorId,
        dataDevolucao: null
    });
}

async function buscarAtivosPorExemplar(exemplarId) {
    return await colecao().findOne({
        exemplarId,
        dataDevolucao: null
    });
}

async function criar(dados) {
    const resultado = await colecao().insertOne(dados);
    return {_id: resultado.insertedId, ...dados};
}

async function atualizar(id, dados) {
    if (!ObjectId.isValid(id)) return null;
    const resultado = await colecao().findOneAndUpdate(
        {_id: new ObjectId(id)},
        {$set: dados},
        {returnDocument: 'after'}
    );
    return resultado;
    }
async function remover(id) {
    if (!ObjectId.isValid(id)) return false;
    const resultado = await colecao().deleteOne({_id: new ObjectId(id)});
    return resultado.deleteOneCount > 0;
}

module.exports = {
    buscarTodas,
    buscarPorId,
    contarAtivosPorLeitor,
    buscarAtivosPorExemplar,
    criar,
    atualizar,
    remover
}