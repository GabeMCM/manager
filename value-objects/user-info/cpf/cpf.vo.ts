// src/core/value-objects/cpf.ts

export class Cpf {
  private readonly _value: string;

  constructor(cpfValue: string) {
    this._value = this.check(cpfValue);
  }

  private check(cpfValue: string): string {
    const cleaned = cpfValue.replace(/\D/g, '');

    if (cleaned.length !== 11) {
      throw new Error('CPF must have 11 digits');
    }

    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cleaned)) {
      throw new Error('Invalid CPF');
    }

    // Valida dígitos verificadores
    const calcDigit = (digits: string, factor: number) => {
      let total = 0;
      for (const d of digits) {
        total += Number(d) * factor--;
      }
      const mod = total % 11;
      return mod < 2 ? 0 : 11 - mod;
    };

    const digit1 = calcDigit(cleaned.slice(0, 9), 10);
    const digit2 = calcDigit(cleaned.slice(0, 10), 11);

    if (digit1 !== Number(cleaned[9]) || digit2 !== Number(cleaned[10])) {
      throw new Error('Invalid CPF');
    }

    return cleaned;
  }

  public get value(): string {
    return this._value;
  }

  public get formatted(): string {
    return this._value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  public equals(other: Cpf): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }
}
