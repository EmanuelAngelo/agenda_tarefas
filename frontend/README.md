# 🚀 Template de Projeto - Vue 3 & Vuetify 3

Este é um template inicial para acelerar o desenvolvimento de novas aplicações web utilizando as tecnologias mais modernas do ecossistema Vue.js.  
A estrutura foi pensada para ser **escalável, organizada e fácil de manter**.

---

## ✨ Features

- **Framework:** Vue 3 (com Composition API e `<script setup>`)  
- **UI Framework:** Vuetify 3  
- **Build Tool:** Vite  
- **Roteamento:** Vue Router  
- **Gerenciamento de Estado:** Pinia  
- **Linguagem:** TypeScript  
- **Layout Padrão:** Estrutura pré-configurada com **Sidebar**, **App Bar** e área de **conteúdo dinâmico**

---

## 📂 Estrutura de Pastas e Padrões

A organização do projeto segue as melhores práticas, separando responsabilidades para facilitar a manutenção e evolução.

```
src/
├── assets/         # Arquivos estáticos (imagens, fontes, etc.)
├── components/     # Componentes Vue reutilizáveis
│   ├── dashboard/  # Componentes específicos da view Dashboard
│   │   ├── DashboardForms.vue
│   │   └── DashboardList.vue
│   └── shared/     # Componentes compartilhados por toda a aplicação
│       └── AppButton.vue
├── layouts/        # Componentes de layout da aplicação (ex: Padrão, Login)
├── plugins/        # Configuração de plugins (vuetify.ts, router.ts, etc.)
├── router/         # Definição das rotas da aplicação
├── store/          # Lógica de estado global com Pinia
├── views/          # "Páginas" da aplicação (ex: HomeView.vue)
└── App.vue         # Componente raiz
└── main.ts         # Ponto de entrada da aplicação
```

### 🔖 Regras de Nomenclatura e Organização

- **Views**: sempre com o sufixo `View.vue` (ex: `HomeView.vue`, `DashboardView.vue`). Representam uma **página completa** associada a uma rota.  
- **Components**: organizados em subpastas correspondentes à **view** em que pertencem.  
  - Se o componente é **genérico** (usado em várias views), ele deve ser colocado em `src/components/shared/`.

---

## 🚀 Como Usar o Template

### 1. Criar uma nova View
Crie um arquivo dentro de `src/views/` com o sufixo `View.vue`.

**Exemplo:** `src/views/ProfileView.vue`

```vue
<template>
  <v-card>
    <v-card-title>Página de Perfil</v-card-title>
    <v-card-text>
      Conteúdo da página de perfil.
    </v-card-text>
  </v-card>
</template>
```

---

### 2. Criar Componentes (se necessário)
Se a view precisa de componentes específicos, crie uma pasta dentro de `src/components/` com o nome da view (em minúsculas).

**Exemplo:**
```
src/components/profile/ProfileAvatar.vue
src/components/profile/ProfileForm.vue
```

---

### 3. Adicionar a Rota
No arquivo `src/router/index.ts`, adicione a nova rota dentro do `children` do layout padrão.

```ts
{
  path: 'profile', // URL: /profile
  name: 'Profile',
  component: () => import('@/views/ProfileView.vue'),
},
```

---

### 4. Adicionar ao Menu de Navegação
No arquivo `src/layouts/Default.vue`, insira o item no array `menuItems`.

```ts
const menuItems = ref([
  // ... outros itens
  { text: 'Perfil', icon: 'mdi-account-outline', to: '/profile' },
]);
```

---

## 📦 Scripts Disponíveis

No diretório do projeto, execute:

- `npm run dev` → Inicia o servidor de desenvolvimento.  
- `npm run build` → Compila a aplicação para produção.  
- `npm run preview` → Inicia um servidor local para testar a build de produção.  
- `npm run lint` → Executa o linter para verificar erros de código.  

---

## 📌 Observação
Este template é flexível e pode ser adaptado conforme a necessidade do projeto.  
Mantenha a **consistência de nomenclatura** e a **organização modular** para garantir a escalabilidade do sistema.  
