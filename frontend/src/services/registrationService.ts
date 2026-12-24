import type { RegistrationFormData, SubmissionOutcome } from '../types/registration';
import { buildRegistrationPayload } from '../utils/validators';

const DEFAULT_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/registration';

export async function submitRegistration(
  data: RegistrationFormData,
  fetchFn: typeof fetch = fetch,
): Promise<SubmissionOutcome> {
  const payload = buildRegistrationPayload(data);

  try {
    const response = await fetchFn(DEFAULT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return {
        ok: true,
        mode: 'api',
        message: 'Cadastro enviado com sucesso para o servidor Express!',
        payload,
      };
    }

    return {
      ok: false,
      mode: 'api',
      message: 'O servidor retornou status ' + response.status + '.',
      payload,
    };
  } catch {
    return {
      ok: true,
      mode: 'mock',
      message:
        'Backend local indisponível — cadastro validado e simulado localmente com sucesso.',
      payload,
    };
  }
}
