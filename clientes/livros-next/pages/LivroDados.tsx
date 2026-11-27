import { useState } from 'react';
import Livro from '../model/Livro';
import ControleLivros from '../controle/ControleLivros';

interface LivroDadosProps {
    onVoltar: () => void;
}

export default function LivroDados({ onVoltar }: LivroDadosProps) {
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [editora, setEditora] = useState('');
    const [salvando, setSalvando] = useState(false);

    async function cadastrarLivro(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!titulo.trim() || !autor.trim() || !editora.trim()) {
            alert('Preencha todos os campos!');
            return;
        }

        try {
            setSalvando(true);

            const novoLivro = new Livro('', titulo, autor, editora);

            await ControleLivros.incluir(novoLivro);

            alert('Livro cadastrado com sucesso!');
            onVoltar();
        } catch (error) {
            alert('Erro ao cadastrar o livro. Verifique o servidor.');
            console.error(error);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <main style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
            <h1>Cadastro de Livros</h1>

            <form onSubmit={cadastrarLivro}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Título:</label>
                    <input
                        type="text"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        required
                        style={{ display: 'block', width: '100%', padding: '10px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Autor:</label>
                    <input
                        type="text"
                        value={autor}
                        onChange={(e) => setAutor(e.target.value)}
                        required
                        style={{ display: 'block', width: '100%', padding: '10px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Editora:</label>
                    <input
                        type="text"
                        value={editora}
                        onChange={(e) => setEditora(e.target.value)}
                        required
                        style={{ display: 'block', width: '100%', padding: '10px' }}
                    />
                </div>

                <button type="submit" disabled={salvando}>
                    {salvando ? 'Salvando...' : 'Cadastrar Livro'}
                </button>

                <button
                    type="button"
                    onClick={onVoltar}
                    style={{ marginLeft: '10px' }}
                >
                    Voltar
                </button>
            </form>
        </main>
    );
}
