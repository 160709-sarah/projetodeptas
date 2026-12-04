const express = require('express');
const controller = require('../controllers/biblioteca.controller');

const router = express.Router();

router.get('/', controller.listarLeitores);
router.post('/', controller.criarLeitor);
router.put('/:id', controller.atualizarLeitor);
router.delete('/:id', controller.removerLeitor);

module.exports = router;