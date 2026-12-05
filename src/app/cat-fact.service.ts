import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface CatFactREST {
  fact: string;
  length: number;
}

@Injectable({
  providedIn: 'root'
})
export class CatFactService {
  constructor(private http: HttpClient) { }

  getNewFact(): Observable<string> {
    return this.http.get<CatFactREST>("https://catfact.ninja/fact").pipe(
      map((d: CatFactREST) => { return d.fact; })
    );
  }
}
