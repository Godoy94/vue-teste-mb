<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RegistrationFormData } from '../../types/registration';
import { evaluatePasswordStrength, isStep3Valid } from '../../utils/validators';

const props = defineProps<{
  modelValue: RegistrationFormData;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: RegistrationFormData];
  back: [];
  continue: [];
}>();

const showPassword = ref(false);
const valid = computed(() => isStep3Valid(props.modelValue));
const strength = computed(() => evaluatePasswordStrength(props.modelValue.senha));

const updatePassword = (value: string) => {
  emit('update:modelValue', { ...props.modelValue, senha: value });
};
</script>

<template>
  <form class="step-form" @submit.prevent="valid && emit('continue')">
    <h2>Senha de acesso</h2>
    <p class="step-desc">Crie uma senha segura com pelo menos 6 caracteres para acessar sua conta.</p>

    <div class="field-group">
      <label for="step3-senha">Sua senha</label>
      <div class="password-wrap">
        <input
          id="step3-senha"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Mínimo de 6 caracteres"
          :value="modelValue.senha"
          @input="updatePassword(($event.target as HTMLInputElement).value)"
        />
        <button
          type="button"
          class="toggle-pass"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? 'Ocultar' : 'Mostrar' }}
        </button>
      </div>
    </div>

    <div v-if="modelValue.senha.length > 0" class="strength-box">
      <div class="strength-meta">
        <span>Força da senha:</span>
        <strong>{{ strength.label }}</strong>
      </div>
      <div class="strength-track">
        <div
          class="strength-fill"
          :class="'strength-' + strength.label.toLowerCase()"
          :style="{ width: Math.min(100, strength.score * 20) + '%' }"
        />
      </div>
    </div>

    <div class="step-actions">
      <button type="button" class="btn-secondary" @click="emit('back')">← Voltar</button>
      <button type="submit" class="btn-primary" :disabled="!valid">Continuar →</button>
    </div>
  </form>
</template>
