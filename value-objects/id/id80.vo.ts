// src/domain/vos/id80.vo.ts

export class ID80 {
    private readonly value: string;

    constructor(value: string) {
        // Remove quaisquer espaços em branco para garantir a validação correta
        const sanitizedValue = value.trim();
        
        // A expressão regular para validar o formato do "80"
        // ^  -> Início da string
        // 8  -> O primeiro dígito deve ser '8'
        // \d -> Qualquer dígito de 0 a 9
        // {7} -> Exatamente 7 repetições do dígito anterior
        // $  -> Fim da string
        const regex = /^8\d{7}$/;

        if (!regex.test(sanitizedValue)) {
            throw new Error('ID80 inválido. Deve ser um número de 8 dígitos que começa com 8.');
        }

        this.value = sanitizedValue;
    }
    
    // Método para acessar o valor de forma segura
    public getValue(): string {
        return this.value;
    }

    // Método de comparação por valor, essencial para Value Objects
    public equals(other: ID80): boolean {
        return this.value === other.getValue();
    }
}