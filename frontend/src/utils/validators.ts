import type { RegistrationFormData, RegistrationPayload } from '../types/registration';

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function maskCpf(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function maskCnpj(value: string): string {
  const digits = onlyDigits(value).slice(0, 14);
  return digits
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

export function maskPhone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d{1,4})$/, '$1-$2');
  }
  return digits.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidCpfLength(cpf: string): boolean {
  return onlyDigits(cpf).length === 11;
}

export function isValidCnpjLength(cnpj: string): boolean {
  return onlyDigits(cnpj).length === 14;
}

export function isValidPhoneLength(phone: string): boolean {
  const len = onlyDigits(phone).length;
  return len === 10 || len === 11;
}

export function evaluatePasswordStrength(password: string): {
  score: number;
  label: 'Fraca' | 'Média' | 'Forte';
} {
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) return { score, label: 'Fraca' };
  if (score <= 3) return { score, label: 'Média' };
  return { score, label: 'Forte' };
}

export function isStep1Valid(data: RegistrationFormData): boolean {
  return isValidEmail(data.email) && (data.tipoPessoa === 'PF' || data.tipoPessoa === 'PJ');
}

export function isStep2Valid(data: RegistrationFormData): boolean {
  const hasName = data.nome.trim().length >= 2;
  const hasPhone = isValidPhoneLength(data.telefone);
  if (data.tipoPessoa === 'PF') {
    return hasName && hasPhone && isValidCpfLength(data.cpf) && data.dataNascimento.trim() !== '';
  }
  return hasName && hasPhone && isValidCnpjLength(data.cnpj) && data.dataAbertura.trim() !== '';
}

export function isStep3Valid(data: RegistrationFormData): boolean {
  return data.senha.trim().length >= 6;
}

export function isFullFormValid(data: RegistrationFormData): boolean {
  return isStep1Valid(data) && isStep2Valid(data) && isStep3Valid(data);
}

export function buildRegistrationPayload(data: RegistrationFormData): RegistrationPayload {
  const tipoPessoa = data.tipoPessoa === 'PJ' ? 'PJ' : 'PF';
  const base: RegistrationPayload = {
    email: data.email.trim(),
    tipoPessoa,
    nome: data.nome.trim(),
    telefone: data.telefone.trim(),
    senha: data.senha,
  };

  if (tipoPessoa === 'PF') {
    return {
      ...base,
      cpf: data.cpf.trim(),
      dataNascimento: data.dataNascimento.trim(),
    };
  }

  return {
    ...base,
    cnpj: data.cnpj.trim(),
    dataAbertura: data.dataAbertura.trim(),
  };
}
