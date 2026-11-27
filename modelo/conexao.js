const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/Livraria')
    .then(() => {
        console.log('Conectado ao MongoDB com sucesso!');
    })
    .catch((erro) => {
        console.error('Erro ao conectar ao MongoDB:', erro);
    });

module.exports = mongoose;
