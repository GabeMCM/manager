// src/core/value-objects/email.ts

export class Email {
  private readonly _value: string;

  constructor(email: string) {
    this._value = this.check(email);
  }

  private check(email: string): string {
    const trimmedEmail = email.trim();

    // Regex simples para validar emails
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      throw new Error('Invalid email format');
    }

    // Verifica se há letras maiúsculas
    if (trimmedEmail !== trimmedEmail.toLowerCase()) {
      throw new Error('Email cannot contain uppercase letters');
    }

    return trimmedEmail;
  }

  public get value(): string {
    return this._value;
  }

  public equals(other: Email): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }
}
