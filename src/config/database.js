const { MongoClient } = require('mongodb');

let client;
let db;

async function conectar() {
  const uri = process.env.MONGODB_URI;
  const nomeDoBanco = process.env.MONGODB_DB_NAME;

  if (!uri || !nomeDoBanco) {
    throw new Error('Defina MONGODB_URI e MONGODB_DB_NAME no arquivo .env.');
  }

  client = new MongoClient(uri);
  await client.connect();

  db = client.db(nomeDoBanco);
  console.log(`Conectado ao MongoDB: ${nomeDoBanco}`);
  return db;
}

function obterBanco() {
  if (!db) {
    throw new Error('Banco de dados não conectado. Chame conectar() primeiro.');
  }
  return db;
}

async function desconectar() {
  if (client) {
    await client.close();
  }
}

module.exports = {
  conectar,
  obterBanco,
  desconectar
};