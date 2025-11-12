import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CalcularCustoService {
  
  private apiUrl = 'http://127.0.0.1:5000/api/calcular_custo'

  constructor(private http: HttpClient){}

  calcularCusto(distancia: number, carga: number, tarifa: number): Observable<any> {
    return this.http.post(this.apiUrl, {distancia, carga, tarifa})
  }
}
