// src/core/value-objects/birth-date.ts

export class BirthDate {
  private readonly _value: string; // Data formatada DD/MM/YYYY
  private readonly _date: Date;    // Objeto Date interno

  constructor(dateString: string) {
    const { cleanedValue, date } = this.validate(dateString);
    this._value = cleanedValue;
    this._date = date;
  }

  private validate(dateString: string): { cleanedValue: string; date: Date } {
    // Formato DD/MM/YYYY
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      throw new Error('BirthDate must be in DD/MM/YYYY format');
    }

    const [day, month, year] = dateString.split('/').map(Number);
    const parsedDate = new Date(year, month - 1, day);

    // Valida se a data é real
    if (
      parsedDate.getFullYear() !== year ||
      parsedDate.getMonth() !== month - 1 ||
      parsedDate.getDate() !== day
    ) {
      throw new Error('Invalid BirthDate');
    }

    const now = new Date();
    const minDate = new Date(now.getFullYear() - 120, now.getMonth(), now.getDate());

    if (parsedDate > now) {
      throw new Error('BirthDate cannot be in the future');
    }

    if (parsedDate < minDate) {
      throw new Error('BirthDate is too far in the past');
    }

    return {
      cleanedValue: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
      date: parsedDate
    };
  }

  public get value(): string {
    return this._value;
  }

  public get date(): Date {
    return new Date(this._date); // Retorna cópia para evitar mutação externa
  }

  public get age(): number {
    const today = new Date();
    let age = today.getFullYear() - this._date.getFullYear();
    const monthDiff = today.getMonth() - this._date.getMonth();
    const dayDiff = today.getDate() - this._date.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  }

  public equals(other: BirthDate): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }

  public valueOf(): Date {
    return this._date; // permite usar em operações com Date
  }
}
