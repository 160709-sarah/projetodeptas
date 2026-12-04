const { MongoClient } = require('mongodb');

let db = null;

async function connectToDatabase() {
  if (db) return db;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.MONGODB_DB || 'projetodeptas';

  const client = new MongoClient(uri);
  await client.connect();

  db = client.db(dbName);
  console.log(`Conectado ao MongoDB: ${dbName}`);
  return db;
}

function getDb() {
  if (!db) {
    throw new Error('Banco de dados não inicializado. Chame connectToDatabase primeiro.');
  }
  return db;
}

module.exports = {
  conectar: connectToDatabase,
  connectToDatabase,
  conectarMongo: connectToDatabase,
  getDb
};