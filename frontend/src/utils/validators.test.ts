import { describe, expect, it } from 'vitest';
import {
  buildRegistrationPayload,
  evaluatePasswordStrength,
  isStep1Valid,
  isStep2Valid,
  maskCnpj,
  maskCpf,
  maskPhone,
} from './validators';

describe('validators', () => {
  it('aplica máscaras de CPF, CNPJ e telefone corretamente', () => {
    expect(maskCpf('12345678901')).toBe('123.456.789-01');
    expect(maskCnpj('12345678000199')).toBe('12.345.678/0001-99');
    expect(maskPhone('11987654321')).toBe('(11) 98765-4321');
  });

  it('valida etapa 1 e etapa 2 para PF e PJ', () => {
    const pf = {
      email: 'gustavo@exemplo.com',
      tipoPessoa: 'PF' as const,
      nome: 'Gustavo Godoy',
      cpf: '123.456.789-01',
      dataNascimento: '1994-05-10',
      cnpj: '',
      dataAbertura: '',
      telefone: '(11) 98765-4321',
      senha: 'Senha@123',
    };
    expect(isStep1Valid(pf)).toBe(true);
    expect(isStep2Valid(pf)).toBe(true);

    const payload = buildRegistrationPayload(pf);
    expect(payload.cpf).toBe('123.456.789-01');
    expect(payload.cnpj).toBeUndefined();
  });

  it('avalia força de senha', () => {
    expect(evaluatePasswordStrength('123456').label).toBe('Fraca');
    expect(evaluatePasswordStrength('Senha123').label).toBe('Média');
    expect(evaluatePasswordStrength('Senha@2026!').label).toBe('Forte');
  });
});
