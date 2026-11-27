import { useState } from 'react';
import LivroLista from './LivroLista';
import LivroDados from './LivroDados';

export default function Home() {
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
