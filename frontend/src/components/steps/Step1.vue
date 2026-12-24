<script setup lang="ts">
import { computed } from 'vue';
import type { PersonType, RegistrationFormData } from '../../types/registration';
import { isStep1Valid, isValidEmail } from '../../utils/validators';

const props = defineProps<{
  modelValue: RegistrationFormData;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: RegistrationFormData];
  continue: [];
}>();

const updateField = <K extends keyof RegistrationFormData>(
  key: K,
  value: RegistrationFormData[K],
) => {
  emit('update:modelValue', { ...props.modelValue, [key]: value });
};

const selectPersonType = (type: PersonType) => {
  updateField('tipoPessoa', type);
};

const valid = computed(() => isStep1Valid(props.modelValue));
const showEmailError = computed(
  () => props.modelValue.email.trim().length > 0 && !isValidEmail(props.modelValue.email),
);
</script>

<template>
  <form class="step-form" @submit.prevent="valid && emit('continue')">
    <h2>Seja bem-vindo(a)</h2>
    <p class="step-desc">Informe seu e-mail e escolha o tipo de conta para iniciar seu cadastro.</p>

    <div class="field-group">
      <label for="step1-email">Endereço de e-mail</label>
      <input
        id="step1-email"
        type="email"
        placeholder="voce@exemplo.com.br"
        :value="modelValue.email"
        @input="updateField('email', ($event.target as HTMLInputElement).value)"
      />
      <span v-if="showEmailError" class="error-msg" role="alert">
        Digite um endereço de e-mail válido.
      </span>
    </div>

    <fieldset class="person-fieldset">
      <legend>Tipo de cadastro</legend>
      <div class="radio-cards">
        <label class="radio-card" :class="{ selected: modelValue.tipoPessoa === 'PF' }">
          <input
            type="radio"
            name="tipoPessoa"
            value="PF"
            :checked="modelValue.tipoPessoa === 'PF'"
            @change="selectPersonType('PF')"
          />
          <strong>Pessoa Física</strong>
          <span>Cadastro com CPF e data de nascimento</span>
        </label>

        <label class="radio-card" :class="{ selected: modelValue.tipoPessoa === 'PJ' }">
          <input
            type="radio"
            name="tipoPessoa"
            value="PJ"
            :checked="modelValue.tipoPessoa === 'PJ'"
            @change="selectPersonType('PJ')"
          />
          <strong>Pessoa Jurídica</strong>
          <span>Cadastro empresarial com CNPJ e data de abertura</span>
        </label>
      </div>
    </fieldset>

    <div class="step-actions single">
      <button type="submit" class="btn-primary" :disabled="!valid">
        Continuar →
      </button>
    </div>
  </form>
</template>
