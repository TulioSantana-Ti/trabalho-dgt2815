import Livro from '../model/Livro';

const baseURL = 'http://localhost:3030/livros';

export interface LivroMongo {
    _id: string;
    titulo: string;
    autor: string;
    editora: string;
}

export default class ControleLivros {

    // Consultar todos os livros
    static async obterLivros(): Promise<LivroMongo[]> {
        const resposta = await fetch(baseURL);

        if (!resposta.ok) {
            throw new Error('Erro ao consultar livros');
        }

        return await resposta.json();
    }

    // Cadastrar um novo livro
    static async incluir(livro: Livro): Promise<LivroMongo> {
        const resposta = await fetch(baseURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                titulo: livro.titulo,
                autor: livro.autor,
                editora: livro.editora
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro ao cadastrar livro');
        }

        return await resposta.json();
    }

    // Excluir um livro pelo código
    static async excluir(codigo: string): Promise<void> {
        const resposta = await fetch(`${baseURL}/${codigo}`, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            throw new Error('Erro ao excluir livro');
        }
    }
}
