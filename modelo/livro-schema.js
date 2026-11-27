const banco = require('./conexao');

const LivroSchema = new banco.Schema({
    titulo: {
        type: String,
        required: true
    },

    autor: {
        type: String,
        required: true
    },

    editora: {
        type: String,
        required: true
    }
});

const Livro = banco.model('Livro', LivroSchema, 'livros');

module.exports = Livro;
