const Livro = require('./livro-schema');
// Consultar todos os livros
const obterLivros = async () => {
    return await Livro.find();
};

// Cadastrar um novo livro
const incluir = async (livro) => {
    return await Livro.create(livro);
};

// Excluir um livro pelo ID
const excluir = async (codigo) => {
    return await Livro.deleteOne({
        _id: codigo
    });
};

module.exports = {
    obterLivros,
    incluir,
    excluir
};
