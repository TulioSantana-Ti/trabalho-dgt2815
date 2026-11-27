import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Livro } from '../model/livro';

@Injectable({
  providedIn: 'root'
})
export class LivroService {

  private baseURL = 'http://localhost:3030/livros';

  constructor(private http: HttpClient) {}

  obterLivros(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.baseURL);
  }

  incluir(livro: Livro): Observable<Livro> {
    return this.http.post<Livro>(this.baseURL, livro);
  }

  excluir(codigo: string): Observable<any> {
    return this.http.delete(`${this.baseURL}/${codigo}`);
  }
}
