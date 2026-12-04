const express = require('express');
const controller = require('../controllers/biblioteca.controller');

const router = express.Router();

router.get('/', controller.listarEmprestimos);
router.post('/', controller.criarEmprestimo);
router.put('/:id', controller.devolverEmprestimo);
router.delete('/:id', controller.removerEmprestimo);

module.exports = router;