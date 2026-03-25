import { add, multiply, fibonacci, isPrime, factorial } from '../../src/utils/math';

describe('Math utilities', () => {
  describe('add', () => {
    it('additionne deux nombres positifs', () => {
      expect(add(2, 3)).toBe(5);
    });
    it('gere les nombres negatifs', () => {
      expect(add(-1, -2)).toBe(-3);
    });
    it('additionne avec zero', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('multiply', () => {
    it('multiplie deux nombres', () => {
      expect(multiply(3, 4)).toBe(12);
    });
    it('multiplie par zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('fibonacci', () => {
    it('retourne 0 pour n=0', () => {
      expect(fibonacci(0)).toBe(0);
    });
    it('retourne 1 pour n=1', () => {
      expect(fibonacci(1)).toBe(1);
    });
    it('calcule fibonacci(10) = 55', () => {
      expect(fibonacci(10)).toBe(55);
    });
    it('calcule fibonacci(20) = 6765', () => {
      expect(fibonacci(20)).toBe(6765);
    });
  });

  describe('isPrime', () => {
    it('retourne false pour les nombres < 2', () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
      expect(isPrime(-5)).toBe(false);
    });
    it('retourne true pour 2', () => {
      expect(isPrime(2)).toBe(true);
    });
    it('identifie les nombres premiers', () => {
      expect(isPrime(17)).toBe(true);
      expect(isPrime(97)).toBe(true);
    });
    it('identifie les non-premiers', () => {
      expect(isPrime(4)).toBe(false);
      expect(isPrime(100)).toBe(false);
    });
  });

  describe('factorial', () => {
    it('retourne 1 pour 0 et 1', () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(1)).toBe(1);
    });
    it('calcule factorial(5) = 120', () => {
      expect(factorial(5)).toBe(120);
    });
    it('lance une erreur pour les negatifs', () => {
      expect(() => factorial(-1)).toThrow('Nombre negatif non supporte');
    });
  });
});
