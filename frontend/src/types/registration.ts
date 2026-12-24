export type PersonType = 'PF' | 'PJ' | '';

export interface RegistrationFormData {
  email: string;
  tipoPessoa: PersonType;
  nome: string;
  cpf: string;
  dataNascimento: string;
  cnpj: string;
  dataAbertura: string;
  telefone: string;
  senha: string;
}

export interface RegistrationPayload {
  email: string;
  tipoPessoa: 'PF' | 'PJ';
  nome: string;
  telefone: string;
  senha: string;
  cpf?: string;
  dataNascimento?: string;
  cnpj?: string;
  dataAbertura?: string;
}

export interface SubmissionOutcome {
  ok: boolean;
  mode: 'api' | 'mock';
  message: string;
  payload: RegistrationPayload;
}
