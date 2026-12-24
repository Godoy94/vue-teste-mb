<script setup lang="ts">
import { ref, watch } from 'vue';
import Step1 from './components/steps/Step1.vue';
import Step2 from './components/steps/Step2.vue';
import Step3 from './components/steps/Step3.vue';
import Step4 from './components/steps/Step4.vue';
import { submitRegistration } from './services/registrationService';
import type { RegistrationFormData, SubmissionOutcome } from './types/registration';

const createEmptyForm = (): RegistrationFormData => ({
  email: '',
  tipoPessoa: 'PF',
  nome: '',
  cpf: '',
  dataNascimento: '',
  cnpj: '',
  dataAbertura: '',
  telefone: '',
  senha: '',
});

const STEP_LABELS = ['Boas-vindas', 'Identificação', 'Senha', 'Revisão'];

const currentStep = ref(1);
const formData = ref<RegistrationFormData>(createEmptyForm());
const submitting = ref(false);
const outcome = ref<SubmissionOutcome | null>(null);
const theme = ref<'dark' | 'light'>('dark');

watch(
  theme,
  (val) => {
    document.documentElement.setAttribute('data-theme', val);
  },
  { immediate: true },
);

const handleSubmit = async () => {
  submitting.value = true;
  outcome.value = await submitRegistration(formData.value);
  submitting.value = false;
};

const handleReset = () => {
  formData.value = createEmptyForm();
  currentStep.value = 1;
  outcome.value = null;
};
</script>

<template>
  <div class="page-shell">
    <header class="topbar">
      <div class="brand">
        <span class="brand-badge">Vue 3.5 · Teste MB</span>
        <div>
          <h1>Cadastro de Conta</h1>
          <p class="tagline">Fluxo em 4 etapas para Pessoa Física e Pessoa Jurídica</p>
        </div>
      </div>

      <button
        type="button"
        class="theme-btn"
        :aria-label="theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro'"
        @click="theme = theme === 'dark' ? 'light' : 'dark'"
      >
        {{ theme === 'dark' ? '☀️ Claro' : '🌙 Escuro' }}
      </button>
    </header>

    <main class="card">
      <div class="stepper-header">
        <span class="step-counter" data-testid="step-counter">
          Etapa <strong>{{ currentStep }}</strong> de 4
        </span>
        <ol class="stepper-dots" aria-label="Progresso do cadastro">
          <li
            v-for="(label, idx) in STEP_LABELS"
            :key="label"
            :class="{ active: currentStep === idx + 1, done: currentStep > idx + 1 }"
          >
            <span class="dot">{{ currentStep > idx + 1 ? '✓' : idx + 1 }}</span>
            <span class="dot-label">{{ label }}</span>
          </li>
        </ol>
      </div>

      <Step1
        v-if="currentStep === 1"
        v-model="formData"
        @continue="currentStep = 2"
      />
      <Step2
        v-else-if="currentStep === 2"
        v-model="formData"
        @back="currentStep = 1"
        @continue="currentStep = 3"
      />
      <Step3
        v-else-if="currentStep === 3"
        v-model="formData"
        @back="currentStep = 2"
        @continue="currentStep = 4"
      />
      <Step4
        v-else
        v-model="formData"
        :submitting="submitting"
        @back="currentStep = 3"
        @submit="handleSubmit"
      />
    </main>

    <div v-if="outcome" class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <span class="modal-badge" :class="outcome.ok ? 'ok' : 'err'">
          {{ outcome.ok ? (outcome.mode === 'api' ? 'API Express' : 'Modo Standalone') : 'Erro' }}
        </span>
        <h3>{{ outcome.ok ? 'Registro bem-sucedido!' : 'Registro falhou' }}</h3>
        <p>{{ outcome.message }}</p>
        <div class="summary-box">
          <div><strong>E-mail:</strong> {{ outcome.payload.email }}</div>
          <div><strong>Tipo:</strong> {{ outcome.payload.tipoPessoa }}</div>
          <div><strong>Nome:</strong> {{ outcome.payload.nome }}</div>
        </div>
        <button type="button" class="btn-primary" @click="handleReset">
          Novo cadastro
        </button>
      </div>
    </div>
  </div>
</template>
