const express = require('express');
const controller = require('../controllers/biblioteca.controller');

const router = express.Router();

router.get('/', controller.listarLivros);
router.post('/', controller.criarLivro);
router.put('/:id', controller.atualizarLivro);
router.delete('/:id', controller.removerLivro);

module.exports = router;