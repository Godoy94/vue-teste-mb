<script setup lang="ts">
import { computed } from 'vue';
import type { RegistrationFormData } from '../../types/registration';
import { isFullFormValid, maskCnpj, maskCpf, maskPhone } from '../../utils/validators';

const props = defineProps<{
  modelValue: RegistrationFormData;
  submitting: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: RegistrationFormData];
  back: [];
  submit: [];
}>();

const isPF = computed(() => props.modelValue.tipoPessoa === 'PF');
const valid = computed(() => isFullFormValid(props.modelValue));

const updateField = <K extends keyof RegistrationFormData>(
  key: K,
  value: RegistrationFormData[K],
) => {
  emit('update:modelValue', { ...props.modelValue, [key]: value });
};
</script>

<template>
  <form class="step-form" @submit.prevent="valid && emit('submit')">
    <h2>Revise suas informações</h2>
    <p class="step-desc">Confira ou ajuste qualquer campo antes de concluir o cadastro.</p>

    <div class="field-group">
      <label for="step4-email">Endereço de e-mail</label>
      <input
        id="step4-email"
        type="email"
        :value="modelValue.email"
        @input="updateField('email', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div class="field-group">
      <label for="step4-nome">{{ isPF ? 'Nome' : 'Razão social' }}</label>
      <input
        id="step4-nome"
        type="text"
        :value="modelValue.nome"
        @input="updateField('nome', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div v-if="isPF" class="field-row">
      <div class="field-group">
        <label for="step4-cpf">CPF</label>
        <input
          id="step4-cpf"
          type="text"
          :value="modelValue.cpf"
          @input="updateField('cpf', maskCpf(($event.target as HTMLInputElement).value))"
        />
      </div>
      <div class="field-group">
        <label for="step4-nasc">Data de nascimento</label>
        <input
          id="step4-nasc"
          type="date"
          :value="modelValue.dataNascimento"
          @input="updateField('dataNascimento', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div v-else class="field-row">
      <div class="field-group">
        <label for="step4-cnpj">CNPJ</label>
        <input
          id="step4-cnpj"
          type="text"
          :value="modelValue.cnpj"
          @input="updateField('cnpj', maskCnpj(($event.target as HTMLInputElement).value))"
        />
      </div>
      <div class="field-group">
        <label for="step4-abertura">Data de abertura</label>
        <input
          id="step4-abertura"
          type="date"
          :value="modelValue.dataAbertura"
          @input="updateField('dataAbertura', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div class="field-row">
      <div class="field-group">
        <label for="step4-tel">Telefone</label>
        <input
          id="step4-tel"
          type="tel"
          :value="modelValue.telefone"
          @input="updateField('telefone', maskPhone(($event.target as HTMLInputElement).value))"
        />
      </div>
      <div class="field-group">
        <label for="step4-senha">Senha</label>
        <input
          id="step4-senha"
          type="password"
          :value="modelValue.senha"
          @input="updateField('senha', ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div class="step-actions">
      <button type="button" class="btn-secondary" @click="emit('back')">← Voltar</button>
      <button type="submit" class="btn-primary" :disabled="!valid || submitting">
        {{ submitting ? 'Cadastrando...' : 'Cadastrar' }}
      </button>
    </div>
  </form>
</template>
