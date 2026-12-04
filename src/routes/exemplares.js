const express = require('express');
const controller = require('../controllers/biblioteca.controller');

const router = express.Router();

router.get('/', controller.listarExemplares);
router.post('/', controller.criarExemplar);
router.put('/:id', controller.atualizarExemplar);
router.delete('/:id', controller.removerExemplar);

module.exports = router;