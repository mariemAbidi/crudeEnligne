import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  //utiliser le crud des categories from backend
  //a travers des requette HTTP get post put delete 
  private http= inject(HttpClient);
  private baseUrl= 'http://localhost:8080/categories';
getAll() : Observable<any[]> {
  return this.http.get<any[]>(this.baseUrl);
}
addCategory(category : any )
{
  return this.http.post(this.baseUrl,category);
}

update(id: number, category: any){
  return this.http.put('${this.baseUrl}/${id}', category); }

delete(id: number){
  return this.http.delete('${this.baseUrl}/${id}');
}
  
}
