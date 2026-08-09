# 💰 Planej.ai – Educador Financeiro Inteligente

O **Planej.ai** é uma aplicação web desenvolvida em **React + TypeScript** que atua como um educador financeiro inteligente.

A aplicação permite que o usuário simule sua situação financeira, informe uma meta, receba uma análise personalizada utilizando **IA Generativa (Google Gemini)** e acompanhe informações que auxiliam na tomada de decisões para alcançar seus objetivos financeiros.

O projeto foi desenvolvido a partir do desafio **"Desenvolvendo Seu Educador Financeiro Inteligente com React e IA Generativa"** da **DIO** e posteriormente evoluído com novas funcionalidades para se tornar uma aplicação mais completa e adequada para portfólio.

---

## ✨ Funcionalidades

Atualmente, o Planej.ai permite:

- 💰 Simular renda, despesas e dívidas mensais.
- 🎯 Definir uma meta financeira personalizada.
- 📅 Informar o prazo desejado para atingir a meta.
- 🤖 Gerar uma análise financeira utilizando IA Generativa com Google Gemini.
- 📊 Exibir um diagnóstico personalizado sobre a viabilidade da meta.
- 💡 Apresentar sugestões financeiras geradas pela IA.
- 💼 Exibir recomendações relacionadas a renda extra e investimentos.
- 📈 Visualizar dados financeiros por meio de gráficos interativos.
- 📊 Exibir indicadores e estatísticas das simulações.
- 🗂️ Armazenar as simulações utilizando LocalStorage.
- 📚 Consultar o histórico de simulações.
- 🔎 Pesquisar e filtrar simulações no histórico.
- 🗑️ Excluir simulações armazenadas.
- 💬 Interagir com o educador financeiro por meio de um chat contextual.
- 🌙 Alternar entre tema claro e escuro.
- ⏳ Utilizar estados de carregamento para melhorar a experiência durante as análises.

---

## 📊 Dashboard Financeiro

O projeto foi além do protótipo inicial e passou a contar com uma área de visualização financeira.

O dashboard permite transformar os dados da simulação em informações mais fáceis de interpretar, utilizando indicadores e gráficos para apresentar diferentes aspectos da situação financeira.

Entre as visualizações estão:

- Distribuição financeira.
- Comparação entre valores planejados e projetados.
- Evolução da economia ao longo do período.
- Indicadores gerais das simulações.
- Status de viabilidade das metas.

Os gráficos são desenvolvidos utilizando **Recharts**.

---

## 🤖 Inteligência Artificial

A integração com a **Google Gemini API** permite que o Planej.ai analise os dados informados pelo usuário e gere uma resposta personalizada.

A IA considera informações como:

- Renda mensal.
- Despesas.
- Dívidas.
- Meta financeira.
- Prazo para atingir a meta.
- Capacidade mensal de economia.

A partir dessas informações, o sistema apresenta um diagnóstico sobre a situação financeira e sugestões que podem ajudar o usuário a tomar decisões mais conscientes.

Além da análise inicial, o projeto também possui uma experiência de interação com o educador financeiro por meio de um **chat contextual**, permitindo continuar a conversa sobre a simulação realizada.

---

## 🗂️ Histórico de Simulações

O Planej.ai possui uma área dedicada ao histórico das simulações realizadas.

Nela, o usuário pode:

- Visualizar as simulações anteriores.
- Consultar informações resumidas de cada simulação.
- Pesquisar registros.
- Filtrar resultados.
- Identificar o status de cada planejamento.
- Acessar os detalhes de uma simulação.
- Excluir registros que não deseja mais manter.

Os dados são armazenados localmente utilizando **LocalStorage**, permitindo preservar as informações mesmo após o fechamento ou atualização da aplicação.

---

## 🚧 Próximas melhorias

O projeto continua em evolução e algumas melhorias planejadas para a versão final incluem:

- Refinamento da experiência de conversação com a IA.
- Evolução do plano de ação financeiro personalizado.
- Melhorias de acessibilidade.
- Refinamentos de responsividade.
- Melhorias de feedback visual e microinterações.
- Animações e transições adicionais.
- Testes e refinamentos finais.
- Deploy da aplicação.
- Documentação visual com screenshots e GIFs.
- Finalização da documentação do projeto.

---

## 🛠️ Tecnologias utilizadas

### Front-end

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **Lucide React**

### Dados e integração

- **Google Gemini API**
- **LocalStorage**

### Visualização de dados

- **Recharts**

### Qualidade e desenvolvimento

- **ESLint**
- **Prettier**
- **Git**
- **GitHub**

---

## 📁 Estrutura do projeto

```text
src/
├── assets/
├── components/
│   ├── chat/
│   ├── charts/
│   ├── dashboard/
│   ├── history/
│   ├── shared/
│   └── ui/
├── context/
├── data/
├── hooks/
├── pages/
├── services/
├── styles/
├── utils/
└── router.tsx
```

A estrutura foi organizada buscando separar responsabilidades e facilitar a manutenção e evolução da aplicação.

---

## 🔄 Fluxo da aplicação

O fluxo principal do Planej.ai funciona da seguinte forma:

```text
                    ┌─────────────────────┐
                    │   Nova Simulação    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Dados financeiros   │
                    │ + Meta + Prazo      │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    Google Gemini    │
                    │    Análise com IA   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Resultado da        │
                    │ Simulação           │
                    └──────────┬──────────┘
                               │
                  ┌────────────┴────────────┐
                  ▼                         ▼
        ┌─────────────────┐       ┌─────────────────┐
        │ Gráficos e      │       │ Chat com        │
        │ indicadores     │       │ Educador IA     │
        └─────────────────┘       └─────────────────┘
                  │
                  ▼
        ┌─────────────────────────┐
        │ Histórico de            │
        │ Simulações              │
        └─────────────────────────┘
```

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/marcinharick23-byte/planejai.git
```

### 2. Acesse a pasta do projeto

```bash
cd planejai
```

### 3. Instale as dependências

```bash
pnpm install
```

### 4. Configure a variável de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_GEMINI_API_KEY=SUA_CHAVE_DA_API
```

> **Importante:** nunca compartilhe sua chave da API publicamente e não faça commit do arquivo `.env`.

### 5. Execute o projeto em ambiente de desenvolvimento

```bash
pnpm dev
```

Após iniciar o servidor, acesse a aplicação pelo endereço informado pelo Vite no terminal.

### 6. Gere a versão de produção

```bash
pnpm build
```

---

## 📌 Objetivo do projeto

O principal objetivo do Planej.ai é demonstrar como **React, TypeScript e Inteligência Artificial Generativa** podem ser utilizados em conjunto para criar uma aplicação web capaz de oferecer uma experiência mais personalizada ao usuário.

O projeto também busca demonstrar conhecimentos de desenvolvimento Front-end, como:

- Componentização.
- Organização de arquitetura.
- Gerenciamento de estado.
- Hooks customizados.
- Tipagem com TypeScript.
- Integração com APIs.
- Persistência de dados.
- Visualização de informações.
- Responsividade.
- UX/UI.
- Boas práticas de desenvolvimento.

Mais do que reproduzir o desafio proposto pela DIO, a aplicação foi evoluída com novas funcionalidades para explorar possibilidades de um produto mais completo.

---

## 📚 Aprendizados

Durante o desenvolvimento do Planej.ai, foram praticados diversos conceitos importantes para o desenvolvimento Front-end moderno.

Entre eles:

- Desenvolvimento de interfaces com React.
- Criação e reutilização de componentes.
- Desenvolvimento de hooks customizados.
- Utilização da Context API.
- Tipagem e organização de dados com TypeScript.
- Consumo e integração com APIs.
- Integração de Inteligência Artificial Generativa.
- Engenharia de Prompt.
- Persistência de informações com LocalStorage.
- Criação de gráficos utilizando Recharts.
- Organização de projetos Front-end.
- Desenvolvimento de interfaces responsivas.
- Aplicação de conceitos de UX/UI.
- Utilização de Git e GitHub para versionamento.
- Tratamento de estados de carregamento e feedback para o usuário.

---

## 🔮 Evolução do projeto

O Planej.ai começou como uma implementação baseada no projeto proposto pela DIO e foi sendo expandido durante o desenvolvimento.

A evolução buscou transformar uma aplicação inicialmente focada na simulação financeira em uma experiência mais completa, adicionando:

```text
Protótipo inicial
       ↓
Simulação financeira
       ↓
Integração com IA
       ↓
Histórico de simulações
       ↓
Dashboard financeiro
       ↓
Gráficos e indicadores
       ↓
Chat contextual com IA
       ↓
Refinamentos de UX/UI
```

Essa evolução faz parte da proposta do projeto como **peça de portfólio**, demonstrando não apenas a implementação de uma solução, mas também a capacidade de identificar oportunidades de melhoria e expandir uma aplicação existente.

---

## 👩‍💻 Desenvolvido por

**Márcia Cristina dos Santos**

🔗 **GitHub:**
https://github.com/marcinharick23-byte

🔗 **LinkedIn:**
https://www.linkedin.com/in/marcia-cristina31/

---

## 📄 Licença

Projeto desenvolvido para fins de **estudo, aprendizado e portfólio**.

A aplicação foi desenvolvida a partir do desafio proposto pela **DIO**, com modificações, melhorias e novas funcionalidades implementadas durante o processo de desenvolvimento.
