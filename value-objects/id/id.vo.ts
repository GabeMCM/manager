export class Id {
  private readonly _value: string;

  constructor(value?: string) {
    if (value) {
      if (Id.isValid(value)) {
        this._value = value;
      } else {
        throw new Error('Invalid UUID format');
      }
    } else {
      this._value = Id.generate();
    }
  }

  public static generate(): string {
    return crypto.randomUUID();  // ✅ UUID v4 nativo
  }

  public static isValid(value: string): boolean {
    // validação simples de UUID v4 (regex)
    const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidV4Regex.test(value);
  }

  public get value(): string {
    return this._value;
  }

  public toString(): string {
    return this._value;
  }

  public equals(other: Id): boolean {
    return this._value === other.value;
  }
}
