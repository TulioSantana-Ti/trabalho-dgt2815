import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Livro } from './model/livro';
import { LivroService } from './services/livro.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  livros: Livro[] = [];

  mostrarFormulario = false;

  novoLivro: Livro = {
    titulo: '',
    autor: '',
    editora: ''
  };

  mensagem = '';

  constructor(private livroService: LivroService) {}

  ngOnInit(): void {
    this.carregarLivros();
  }

  carregarLivros(): void {
    this.livroService.obterLivros().subscribe({
      next: (dados) => {
        this.livros = dados;
      },
      error: (erro) => {
        console.error('Erro ao carregar livros:', erro);
        this.mensagem = 'Não foi possível carregar os livros.';
      }
    });
  }

  cadastrarLivro(): void {
    if (
      !this.novoLivro.titulo.trim() ||
      !this.novoLivro.autor.trim() ||
      !this.novoLivro.editora.trim()
    ) {
      this.mensagem = 'Preencha todos os campos!';
      return;
    }

    this.livroService.incluir(this.novoLivro).subscribe({
      next: () => {
        this.mensagem = 'Livro cadastrado com sucesso!';

        this.novoLivro = {
          titulo: '',
          autor: '',
          editora: ''
        };

        this.mostrarFormulario = false;
        this.carregarLivros();
      },
      error: (erro) => {
        console.error('Erro ao cadastrar:', erro);
        this.mensagem = 'Erro ao cadastrar o livro.';
      }
    });
  }

  excluirLivro(livro: Livro): void {
    if (!livro._id) {
      return;
    }

    const confirmar = window.confirm(
      'Deseja realmente excluir este livro?'
    );

    if (!confirmar) {
      return;
    }

    this.livroService.excluir(livro._id).subscribe({
      next: () => {
        this.mensagem = 'Livro excluído com sucesso!';
        this.carregarLivros();
      },
      error: (erro) => {
        console.error('Erro ao excluir:', erro);
        this.mensagem = 'Erro ao excluir o livro.';
      }
    });
  }
}
