import * as VO from './value-objects/index.ts'; // importa todos os VOs do barrel

type dados = {
  id: VO.Id;
  data: Date;
  consultor: string;
  cliente: {
    nome: VO.Name;
    documento: {
      cpf: VO.Cpf;
      rg?: {
        numero: string;
        orgao: string;
      };
    };
    nomeMae?: VO.Name;
    dataNasc?: VO.BirthDate;
    contato: {
      email?: VO.Email;
      numero: VO.ContactNumber;
    };
    endereco: {
      cep: VO.ZipCode;
      rua?: VO.StreetName;
      bairro?: VO.District;
      numero: VO.HouseNumber;
      complemento?: VO.Complement;
      cidade?: VO.City;
      estado?: VO.State;
    };
  };
  atendimento: {
    senha: VO.Password;
    procura: string;
    venda?: {
      realizado: boolean;
      produto?: {
        tipo: string;
        descricao: string;
        valor: string;
      }[];
      servico?: {
        tipo: string;
        descricao: string;
        valor: string;
      }[];
      contrato?: {
        ged: string;
        ordem: string;
      }[];
    };
  };
};

type index = Record<login, string[]>;

type categoria = "CN" | "GG";

type notas = Record<string, Record<string, string>[]> 
    
type login = string;

type Document = {
    cpf: VO.Cpf
    rg?: {
        numero: string,
        orgao: string
    }
}

type userDataObj = {
  nome: VO.Name;
  password: VO.Password;
  categoria: categoria;
};

type UserResult = {
  success: boolean;
  data?: userDataObj;
  message?: string;atendimento
};

type userData = Record<login, userDataObj>;

export type {
  dados,
  Document,
  index,
  categoria,
  login,
  userDataObj,
  userData,
  UserResult,
  notas
};
