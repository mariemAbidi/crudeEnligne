import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  public baseUrl= 'http://localhost:8080/products';

  getAll() : Observable<any[]> 
  {
    return this.http.get<any[]>(this.baseUrl);
  }

add(productData : any )
{
  return this.http.post(this.baseUrl,productData);
}

update(productId: any, productData : any){
  return this.http.put('${this.baseUrl}/${productId}', productData); }

delete(productId: any){
  return this.http.delete('${this.baseUrl}/${productId}');
}

  
}
