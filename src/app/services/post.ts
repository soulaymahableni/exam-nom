import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Post {
  id: string;
  titre: string;
  contenu: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {
  // pour la phase sans backend actif, on peut utiliser cette liste
  private postList: Post[] = [
    { id: '1', titre: 'Premier post', contenu: 'détails premier post' },
    { id: '2', titre: 'Deuxième post', contenu: 'détails deuxième post' },
    { id: '3', titre: 'Troisième post', contenu: 'détails troisième post' }
  ];

  // change later pour utiliser l'API (ex: http://localhost:3000/postList)
  private apiUrl = 'http://localhost:3000/postList';

  constructor(private http: HttpClient) { }

  // version mock (sans back) :
  getPostsMock(): Observable<Post[]> {
    return of(this.postList);
  }

  // version qui appelle le backend :
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }
}
