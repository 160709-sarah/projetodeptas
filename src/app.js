const express = require('express');
const livrosRoutes = require('./routes/livros');
const leitoresRoutes = require('./routes/leitores');
const exemplaresRoutes = require('./routes/exemplares');
const emprestimosRoutes = require('./routes/emprestimos');

const app = express();

app.use(express.json());

app.use('/livros', livrosRoutes);
app.use('/leitores', leitoresRoutes);
app.use('/exemplares', exemplaresRoutes);
app.use('/emprestimos', emprestimosRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada.' });
});

module.exports = app;