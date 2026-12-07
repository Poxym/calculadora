import { Injectable } from '@angular/core';

/** Lógica pura de la calculadora: separada de la vista para poder probarla. */
@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  calcular(a: number, b: number, op: string): number {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷':
        if (b === 0) throw new Error('No se puede dividir entre 0');
        return a / b;
      default: throw new Error('Operación no válida');
    }
  }
}
