import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  const s = new CalculadoraService();
  it('suma', () => expect(s.calcular(2, 3, '+')).toBe(5));
  it('resta', () => expect(s.calcular(5, 3, '-')).toBe(2));
  it('multiplica', () => expect(s.calcular(12, 3, '×')).toBe(36));
  it('divide', () => expect(s.calcular(12, 3, '÷')).toBe(4));
  it('controla la división entre cero', () => expect(() => s.calcular(1, 0, '÷')).toThrowError('No se puede dividir entre 0'));
});
