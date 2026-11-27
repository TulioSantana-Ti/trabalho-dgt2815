const express = require('express');
const router = express.Router();

const livroDAO = require('../modelo/livro-dao');

// Rota GET - Consultar todos os livros
router.get('/', async (req, res) => {
    try {
        const livros = await livroDAO.obterLivros();
        res.json(livros);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao consultar livros',
            erro: erro.message
        });
    }
});

// Rota POST - Cadastrar um livro
router.post('/', async (req, res) => {
    try {
        const novoLivro = await livroDAO.incluir(req.body);
        res.status(201).json(novoLivro);
    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao cadastrar livro',
            erro: erro.message
        });
    }
});

// Rota DELETE - Excluir um livro pelo ID
router.delete('/:codigo', async (req, res) => {
    try {
        const resultado = await livroDAO.excluir(req.params.codigo);

        if (resultado.deletedCount === 0) {
            return res.status(404).json({
                mensagem: 'Livro não encontrado'
            });
        }

        res.json({
            mensagem: 'Livro excluído com sucesso!'
        });
    } catch (erro) {
        res.status(400).json({
            mensagem: 'Erro ao excluir livro',
            erro: erro.message
        });
    }
});

module.exports = router;
