import { Component} from '@angular/core';
import { CalcularCustoService } from '../services/calcular-custo';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calcular-custo',
  imports: [FormsModule, CommonModule],
  templateUrl: './calcular-custo.html',
  styleUrl: './calcular-custo.css',
})
export class CalcularCusto {
  distancia: number = 0;
  carga: number = 0;
  tarifa_km: number = 1;
  custo_total: number | null = null;


  constructor(private calcularCustoService: CalcularCustoService) {}

  calcularCusto(): void{
    this.calcularCustoService.calcularCusto(this.distancia, this.carga, this.tarifa_km).subscribe({
      next: (res) => this.custo_total = res.custo_total,
      error: (err) => console.error('Erro: ', err)
    })
  }


}
