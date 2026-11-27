import { useEffect, useState } from 'react';
import ControleLivros, { LivroMongo } from '../controle/ControleLivros';

interface LivroListaProps {
    onNovoLivro: () => void;
}

export default function LivroLista({ onNovoLivro }: LivroListaProps) {
    const [livros, setLivros] = useState<LivroMongo[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    async function carregarLivros() {
        try {
            setCarregando(true);
            setErro('');

            const dados = await ControleLivros.obterLivros();
            setLivros(dados);
        } catch (error) {
            setErro('Não foi possível carregar os livros.');
            console.error(error);
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarLivros();
    }, []);

    async function excluirLivro(codigo: string) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este livro?'
        );

        if (!confirmar) return;

        try {
            await ControleLivros.excluir(codigo);
            await carregarLivros();
        } catch (error) {
            alert('Não foi possível excluir o livro.');
            console.error(error);
        }
    }

    return (
        <main style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
            <h1>Biblioteca de Livros</h1>

            <button onClick={onNovoLivro}>
                Cadastrar novo livro
            </button>

            <h2>Livros cadastrados</h2>

            {carregando && <p>Carregando livros...</p>}

            {erro && <p>{erro}</p>}

            {!carregando && !erro && livros.length === 0 && (
                <p>Nenhum livro cadastrado.</p>
            )}

            {livros.map((livro) => (
                <div
                    key={livro._id}
                    style={{
                        border: '1px solid #ccc',
                        padding: '15px',
                        marginTop: '10px',
                        borderRadius: '8px'
                    }}
                >
                    <h3>{livro.titulo}</h3>
                    <p>Autor: {livro.autor}</p>
                    <p>Editora: {livro.editora}</p>

                    <button onClick={() => excluirLivro(livro._id)}>
                        Excluir
                    </button>
                </div>
            ))}
        </main>
    );
}
