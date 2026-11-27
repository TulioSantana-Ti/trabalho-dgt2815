import { useState } from 'react';
import LivroLista from './LivroLista';
import LivroDados from './LivroDados';

function App() {
    const [tela, setTela] = useState<'lista' | 'cadastro'>('lista');

    return (
        <div>
            {tela === 'lista' ? (
                <LivroLista
                    onNovoLivro={() => setTela('cadastro')}
                />
            ) : (
                <LivroDados
                    onVoltar={() => setTela('lista')}
                />
            )}
        </div>
    );
}

export default App;

