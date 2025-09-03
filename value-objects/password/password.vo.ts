// src/shared/value-objects/password/password.ts
export class Password {
  private readonly _hash: string;

  private constructor(hash: string) {
    this._hash = hash;
  }

  // Factory async para criar a instância
  public static async create(password: string): Promise<Password> {
    const validated = Password.validate(password);
    const hash = await Password.hash(validated);
    return new Password(hash);
  }

  private static validate(password: string): string {
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    if (!/[a-z]/.test(password)) {
      throw new Error('Password must include at least one lowercase letter');
    }

    if (!/[A-Z]/.test(password)) {
      throw new Error('Password must include at least one uppercase letter');
    }

    if (!/\d/.test(password)) {
      throw new Error('Password must include at least one number');
    }

    return password;
  }

  private static async hash(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  public async verify(password: string): Promise<boolean> {
    const hash = await Password.hash(password);
    return hash === this._hash;
  }

  public get value(): string {
    return this._hash; // retorna apenas o hash
  }

  public equals(other: Password): boolean {
    return this._hash === other.value;
  }

  public toString(): string {
    return this._hash;
  }
}
