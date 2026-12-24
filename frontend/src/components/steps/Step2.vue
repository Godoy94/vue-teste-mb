<script setup lang="ts">
import { computed } from 'vue';
import type { RegistrationFormData } from '../../types/registration';
import { isStep2Valid, maskCnpj, maskCpf, maskPhone } from '../../utils/validators';

const props = defineProps<{
  modelValue: RegistrationFormData;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: RegistrationFormData];
  back: [];
  continue: [];
}>();

const isPF = computed(() => props.modelValue.tipoPessoa === 'PF');
const valid = computed(() => isStep2Valid(props.modelValue));

const updateField = <K extends keyof RegistrationFormData>(
  key: K,
  value: RegistrationFormData[K],
) => {
  emit('update:modelValue', { ...props.modelValue, [key]: value });
};
</script>

<template>
  <form class="step-form" @submit.prevent="valid && emit('continue')">
    <h2>{{ isPF ? 'Pessoa Física' : 'Pessoa Jurídica' }}</h2>
    <p class="step-desc">
      {{ isPF ? 'Preencha seus dados pessoais de identificação.' : 'Preencha os dados da sua empresa.' }}
    </p>

    <div class="field-group">
      <label for="step2-nome">{{ isPF ? 'Nome completo' : 'Razão social' }}</label>
      <input
        id="step2-nome"
        type="text"
        :placeholder="isPF ? 'Ex.: Gustavo Godoy' : 'Ex.: Empresa Exemplo LTDA'"
        :value="modelValue.nome"
        @input="updateField('nome', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <template v-if="isPF">
      <div class="field-row">
        <div class="field-group">
          <label for="step2-cpf">CPF</label>
          <input
            id="step2-cpf"
            type="text"
            inputmode="numeric"
            placeholder="000.000.000-00"
            :value="modelValue.cpf"
            @input="updateField('cpf', maskCpf(($event.target as HTMLInputElement).value))"
          />
        </div>

        <div class="field-group">
          <label for="step2-nasc">Data de nascimento</label>
          <input
            id="step2-nasc"
            type="date"
            :value="modelValue.dataNascimento"
            @input="updateField('dataNascimento', ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>
    </template>

    <template v-else>
      <div class="field-row">
        <div class="field-group">
          <label for="step2-cnpj">CNPJ</label>
          <input
            id="step2-cnpj"
            type="text"
            inputmode="numeric"
            placeholder="00.000.000/0000-00"
            :value="modelValue.cnpj"
            @input="updateField('cnpj', maskCnpj(($event.target as HTMLInputElement).value))"
          />
        </div>

        <div class="field-group">
          <label for="step2-abertura">Data de abertura</label>
          <input
            id="step2-abertura"
            type="date"
            :value="modelValue.dataAbertura"
            @input="updateField('dataAbertura', ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>
    </template>

    <div class="field-group">
      <label for="step2-telefone">Telefone</label>
      <input
        id="step2-telefone"
        type="tel"
        inputmode="tel"
        placeholder="(11) 99999-9999"
        :value="modelValue.telefone"
        @input="updateField('telefone', maskPhone(($event.target as HTMLInputElement).value))"
      />
    </div>

    <div class="step-actions">
      <button type="button" class="btn-secondary" @click="emit('back')">← Voltar</button>
      <button type="submit" class="btn-primary" :disabled="!valid">Continuar →</button>
    </div>
  </form>
</template>
