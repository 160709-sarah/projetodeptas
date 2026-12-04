const service = require('../services/biblioteca.service');

function tratarErro(res, error, mensagemPadrao) {
  if (error.status) {
    return res.status(error.status).json({ error: error.message });
  }
  console.error(error);
  return res.status(500).json({ error: mensagemPadrao });
}

// ==================== LIVROS ====================
async function listarLivros(req, res) {
  try {
    const livros = await service.listarLivros();
    res.json(livros);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao listar os livros.');
  }
}

async function criarLivro(req, res) {
  try {
    const novoLivro = await service.criarLivro(req.body);
    res.status(201).json(novoLivro);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao criar o livro.');
  }
}

async function atualizarLivro(req, res) {
  try {
    const livroAtualizado = await service.atualizarLivro(req.params.id, req.body);
    res.json(livroAtualizado);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao atualizar o livro.');
  }
}

async function removerLivro(req, res) {
  try {
    const livroRemovido = await service.removerLivro(req.params.id);
    res.json({ mensagem: 'Livro removido com sucesso', livro: livroRemovido });
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao remover o livro.');
  }
}

// ==================== LEITORES ====================
async function listarLeitores(req, res) {
  try {
    const leitores = await service.listarLeitores();
    res.json(leitores);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao listar os leitores.');
  }
}

async function criarLeitor(req, res) {
  try {
    const novoLeitor = await service.criarLeitor(req.body);
    res.status(201).json(novoLeitor);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao criar o leitor.');
  }
}

async function atualizarLeitor(req, res) {
  try {
    const leitorAtualizado = await service.atualizarLeitor(req.params.id, req.body);
    res.json(leitorAtualizado);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao atualizar o leitor.');
  }
}

async function removerLeitor(req, res) {
  try {
    const leitorRemovido = await service.removerLeitor(req.params.id);
    res.json({ mensagem: 'Leitor removido com sucesso', leitor: leitorRemovido });
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao remover o leitor.');
  }
}

// ==================== EXEMPLARES ====================
async function listarExemplares(req, res) {
  try {
    const exemplares = await service.listarExemplares();
    res.json(exemplares);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao listar os exemplares.');
  }
}

async function criarExemplar(req, res) {
  try {
    const novoExemplar = await service.criarExemplar(req.body);
    res.status(201).json(novoExemplar);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao criar o exemplar.');
  }
}

async function atualizarExemplar(req, res) {
  try {
    const exemplarAtualizado = await service.atualizarExemplar(req.params.id, req.body);
    res.json(exemplarAtualizado);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao atualizar o exemplar.');
  }
}

async function removerExemplar(req, res) {
  try {
    const exemplarRemovido = await service.removerExemplar(req.params.id);
    res.json({ mensagem: 'Exemplar removido com sucesso', exemplar: exemplarRemovido });
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao remover o exemplar.');
  }
}

// ==================== EMPRÉSTIMOS ====================
async function listarEmprestimos(req, res) {
  try {
    const emprestimos = await service.listarEmprestimos();
    res.json(emprestimos);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao listar os empréstimos.');
  }
}

async function criarEmprestimo(req, res) {
  try {
    const novoEmprestimo = await service.criarEmprestimo(req.body);
    res.status(201).json(novoEmprestimo);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao criar o empréstimo.');
  }
}

async function devolverEmprestimo(req, res) {
  try {
    const emprestimoDevolvido = await service.devolverEmprestimo(req.params.id);
    res.json(emprestimoDevolvido);
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao registrar devolução.');
  }
}

async function removerEmprestimo(req, res) {
  try {
    const emprestimoRemovido = await service.removerEmprestimo(req.params.id);
    res.json({ mensagem: 'Empréstimo removido com sucesso', emprestimo: emprestimoRemovido });
  } catch (error) {
    tratarErro(res, error, 'Erro interno ao remover o empréstimo.');
  }
}

module.exports = {
  listarLivros,
  criarLivro,
  atualizarLivro,
  removerLivro,
  listarLeitores,
  criarLeitor,
  atualizarLeitor,
  removerLeitor,
  listarExemplares,
  criarExemplar,
  atualizarExemplar,
  removerExemplar,
  listarEmprestimos,
  criarEmprestimo,
  devolverEmprestimo,
  removerEmprestimo
};