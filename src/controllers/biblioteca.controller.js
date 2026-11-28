// src/controllers/biblioteca.controller.js

import * as service from '../services/biblioteca.service.js';

export async function listarLivros(req, res) {
  try {
    res.json(await service.listarLivros());
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Erro interno ao listar os livros.'
    });
  }
}

export async function listarLeitores(req, res) {
  try {
    res.json(await service.listarLeitores());
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Erro interno ao listar os leitores.'
    });
  }
}

export async function listarExemplares(req, res) {
  try {
    res.json(await service.listarExemplares());
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Erro interno ao listar os exemplares.'
    });
  }
}

export async function listarEmprestimos(req, res) {
  try {
    res.json(await service.listarEmprestimos());
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Erro interno ao listar os empréstimos.'
    });
  }
}