import { Component, inject, signal } from '@angular/core';
import { CalculadoraService } from '../calculadora.service';

/** Componente standalone: maneja la pantalla y las teclas. */
@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  private calc = inject(CalculadoraService);

  pantalla = signal('0');      // número que se muestra
  operacion = signal('');      // ej. "12 ×"
  private anterior: number | null = null;
  private op = '';
  private nuevo = true;

  teclas = ['7','8','9','÷','4','5','6','×','1','2','3','-','C','0','=','+'];

  pulsar(t: string) {
    if (/\d/.test(t)) return this.numero(t);
    if (t === 'C') return this.borrar();
    if (t === '=') return this.resultado();
    this.operador(t);
  }

  private numero(d: string) {
    this.pantalla.set(this.nuevo || this.pantalla() === '0' ? d : this.pantalla() + d);
    this.nuevo = false;
  }

  private operador(o: string) {
    if (this.anterior !== null && !this.nuevo) this.resultado();
    this.anterior = Number(this.pantalla());
    this.op = o;
    this.operacion.set(`${this.anterior} ${o}`);
    this.nuevo = true;
  }

  private resultado() {
    if (this.anterior === null) return;
    const b = Number(this.pantalla());
    try {
      const r = this.calc.calcular(this.anterior, b, this.op);
      this.operacion.set(`${this.anterior} ${this.op} ${b} =`);
      this.pantalla.set(String(r));
    } catch (e) {
      this.operacion.set('');
      this.pantalla.set((e as Error).message);
    }
    this.anterior = null;
    this.nuevo = true;
  }

  private borrar() {
    this.pantalla.set('0');
    this.operacion.set('');
    this.anterior = null;
    this.nuevo = true;
  }
}
