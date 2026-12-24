# Cadastro Multi-Etapas (Teste MB) — Vue 3.5 + Express

Modernização do desafio técnico de cadastro em 4 etapas (`vue-teste-mb`) para **Vue 3.5.48**, **TypeScript** e **Vite** no `frontend/`, mantendo o servidor **Express** original intacto no `backend/` e adicionando validação, máscaras de CPF/CNPJ/telefone, indicador de força de senha, modo claro/escuro e fallback standalone quando a API local não estiver ativa.

![Preview do Cadastro MB](docs/screenshot.png)

## Funcionalidades

- **Fluxo em 4 Etapas com Stepper Visual:**
  1. **Boas-vindas:** e-mail validado e escolha entre **Pessoa Física (PF)** ou **Pessoa Jurídica (PJ)**.
  2. **Identificação:** campos dinâmicos com máscaras automáticas de CPF, CNPJ e telefone.
  3. **Senha de Acesso:** campo com mostrar/ocultar e medidor de força da senha.
  4. **Revisão:** conferência e edição rápida antes do envio via `POST /registration`.
- **Integração com Backend Express + Fallback Standalone:** envia para `http://localhost:3000/registration` quando o backend está ativo e faz simulação local validada caso o frontend seja executado isoladamente.
- **Tema Claro e Escuro** e interface 100% em pt-BR.

## Stack

- **Frontend:** Vue 3.5.48 (`<script setup lang="ts">`), TypeScript, Vite, Vitest, `@vue/test-utils`, ESLint
- **Backend:** Node.js + Express + CORS (`backend/server.js`)
- **CI:** GitHub Actions em Node 22

## Como Executar

### Frontend (Vue 3.5 + Vite)

```bash
cd frontend
npm install
npm run dev      # servidor de desenvolvimento
npm run lint     # verificação ESLint
npm test         # testes unitários (Vitest + Vue Test Utils)
npm run build    # build de produção em frontend/dist
```

### Backend (Express)

Após gerar o build do frontend (`frontend/dist`):

```bash
cd backend
npm install
node server.js
# Acesse http://localhost:3000/registration
```
