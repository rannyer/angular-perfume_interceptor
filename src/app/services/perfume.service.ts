import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Perfume } from '../models/perfume.model';

@Injectable({
  providedIn: 'root'
})
export class PerfumeService {
  url = 'http://localhost:8080/perfumes'
  constructor(private http:HttpClient){}


  getAll():Observable<Perfume[]>{
    return this.http.get<Perfume[]>(this.url)
  }
}
