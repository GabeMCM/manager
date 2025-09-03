import * as VO from "../value-objects/index.ts"
import * as T from "../types.ts"

type Cliente = {
    id?: VO.Cpf,
    nome: VO.Name,
    documento: T.Document,
    filiacao: string,
    dataNasc: VO.BirthDate,
    contato: VO.Contact,
    notas?: T.notas
} 

export const Cliente = {
    create(params: Omit<Cliente, 'id'>): Cliente {

        const clienteId = params.documento.cpf

        return {
            id: clienteId,
            nome: params.nome,
            documento: params.documento,
            filiacao: params.filiacao,
            dataNasc: params.dataNasc,
            contato: params.contato
        };
    },

    update(cliente: Cliente, novoDado: Partial<Cliente>) {
        return {
            ...cliente,
            ...novoDado
        }
    }
}