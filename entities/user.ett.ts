import * as VO from "../value-objects/index.ts"
import * as T from "../types.ts"

type Consultor = {
    id?: VO.Cpf,
    id80: VO.ID80 | "",
    nome: VO.Name,
    documento: T.Document,
    filiacao: string,
    dataNasc: VO.BirthDate,
    contato: VO.Contact,
    notas?: T.notas
} 

export const Consultor = {
    create(params: Omit<Consultor, 'id80'>): Consultor {

        const ConsultorId = params.documento.cpf

        return {
            id: ConsultorId,
            id80: "",
            nome: params.nome,
            documento: params.documento,
            filiacao: params.filiacao,
            dataNasc: params.dataNasc,
            contato: params.contato
        };
    },

    update(Consultor: Consultor, novoDado: Partial<Consultor>) {
        return {
            ...Consultor,
            ...novoDado
        }
    }
}