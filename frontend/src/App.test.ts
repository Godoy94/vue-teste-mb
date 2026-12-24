import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import App from './App.vue';

describe('App — Cadastro em 4 etapas (Vue 3.5)', () => {
  it('inicia na etapa 1 e exige e-mail válido para continuar', async () => {
    const wrapper = mount(App);
    expect(wrapper.get('[data-testid="step-counter"]').text()).toContain('Etapa 1 de 4');

    const nextBtn = wrapper.get('button[type="submit"]');
    expect((nextBtn.element as HTMLButtonElement).disabled).toBe(true);

    await wrapper.get('#step1-email').setValue('gustavo@exemplo.com');
    expect((nextBtn.element as HTMLButtonElement).disabled).toBe(false);
  });

  it('navega pelas 4 etapas do fluxo Pessoa Física', async () => {
    const wrapper = mount(App);

    await wrapper.get('#step1-email').setValue('gustavo@exemplo.com');
    await wrapper.get('form').trigger('submit.prevent');
    expect(wrapper.get('[data-testid="step-counter"]').text()).toContain('Etapa 2 de 4');

    await wrapper.get('#step2-nome').setValue('Gustavo Godoy');
    await wrapper.get('#step2-cpf').setValue('12345678901');
    await wrapper.get('#step2-nasc').setValue('1994-05-10');
    await wrapper.get('#step2-telefone').setValue('11987654321');
    await wrapper.get('form').trigger('submit.prevent');
    expect(wrapper.get('[data-testid="step-counter"]').text()).toContain('Etapa 3 de 4');

    await wrapper.get('#step3-senha').setValue('Senha@2026');
    await wrapper.get('form').trigger('submit.prevent');
    expect(wrapper.get('[data-testid="step-counter"]').text()).toContain('Etapa 4 de 4');
    expect(wrapper.text()).toContain('Revise suas informações');
  });
});
