import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, map } from 'rxjs';

interface CataasCat {
  id: string;
  url: string;
  mimetype: string;
  tags: string[];
  created_at: string;
}

@Injectable({
  providedIn: 'root'
})
export class CatPicService {
  constructor(private http: HttpClient) { }

  getNewPic(): Observable<string> {
    return this.http.get<CataasCat>(`https://cataas.com/cat?json=true&_=${Date.now()}`).pipe(
      map((cat: CataasCat) => { return cat.url; })
    );
  }
}
