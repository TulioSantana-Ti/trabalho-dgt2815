export default class Livro {
    codigo: string;
    titulo: string;
    autor: string;
    editora: string;

    constructor(
        codigo: string = '',
        titulo: string = '',
        autor: string = '',
        editora: string = ''
    ) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.autor = autor;
        this.editora = editora;
    }
}
