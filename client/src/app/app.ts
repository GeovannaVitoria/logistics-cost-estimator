import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { CalcularCusto } from './calcular-custo/calcular-custo';

@Component({
  selector: 'app-root',
  imports: [CalcularCusto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'client';
}
