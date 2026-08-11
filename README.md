# 💰 Planej.ai — Educador Financeiro Inteligente

> Uma aplicação web que utiliza Inteligência Artificial Generativa para ajudar usuários a analisar sua situação financeira, planejar metas e tomar decisões mais conscientes sobre seu dinheiro.

🌐 **Demo:** https://planejai-plum.vercel.app/  
💻 **GitHub:** https://github.com/marcinharick23-byte/planejai

---

## 🎬 Demonstração

[🎥 Assistir à demonstração](./public/planejai-demo.mp4)

## 📌 Sobre o projeto

O **Planej.ai** é uma aplicação web desenvolvida com **React + TypeScript** que funciona como um educador financeiro inteligente.

A aplicação permite que o usuário informe sua renda, despesas, dívidas e uma meta financeira. A partir desses dados, o sistema calcula indicadores financeiros e utiliza a **API do Google Gemini** para gerar uma análise personalizada.

Além da análise inicial, o projeto foi evoluído para oferecer uma experiência mais completa, incluindo:

- Dashboard financeiro.
- Gráficos interativos.
- Histórico de simulações.
- Busca e filtros.
- Plano de ação personalizado.
- Chat contextual com Inteligência Artificial.
- Persistência das simulações no LocalStorage.
- Tema claro e escuro.

O projeto foi desenvolvido originalmente a partir do desafio:

**"Desenvolvendo Seu Educador Financeiro Inteligente com React e IA Generativa"**, da DIO.

A aplicação foi posteriormente expandida com funcionalidades próprias para transformar o projeto em uma experiência mais completa e adequada para portfólio.

## 📸 Screenshots

### Tela inicial

![Tela inicial do Planej.ai](./public/screenshots/home.png)

### Resultado da simulação

![Resultado da simulação](./public/screenshots/resultado.png)

### Histórico de simulações

![Histórico de simulações](./public/screenshots/historico.png)

### Chat com o Educador Financeiro

![Chat com o Educador Financeiro](./public/screenshots/chat.png)

---

## ✨ Funcionalidades

### 💰 Simulação financeira

O usuário pode informar:

- Renda mensal.
- Custos fixos.
- Dívidas e parcelas.
- Objetivo financeiro.
- Valor da meta.
- Prazo para alcançar a meta.

A aplicação utiliza esses dados para analisar a viabilidade do planejamento.

---

### 🤖 Análise financeira com IA

Após a simulação, o Planej.ai utiliza o **Google Gemini** para gerar uma análise personalizada contendo:

- 🎯 Viabilidade da meta.
- 💰 Diagnóstico financeiro.
- 📋 Sugestões práticas.
- 💡 Estratégias para aumentar a renda.
- 🏦 Sugestões de investimento.
- 📋 Plano de ação recomendado.
- 🚀 Mensagem final personalizada.

A IA recebe os dados da simulação e produz recomendações contextualizadas de acordo com o perfil financeiro informado.

---

### 📊 Dashboard financeiro

A página de resultados apresenta indicadores e visualizações para facilitar a compreensão da situação financeira.

O dashboard permite visualizar de forma mais clara:

- Distribuição da renda.
- Despesas.
- Dívidas.
- Valor disponível.
- Meta financeira.
- Projeção de acúmulo.

---

### 📈 Gráficos interativos

Foram implementados gráficos utilizando **Recharts**:

- Distribuição orçamentária.
- Meta versus valor projetado.
- Evolução do acúmulo ao longo dos meses.

Os gráficos transformam os dados financeiros em informações visuais mais fáceis de interpretar.

---

### 💬 Chat com Educador Financeiro

O usuário pode continuar a conversa com a IA depois de receber sua análise.

É possível fazer perguntas como:

- "Como posso aumentar minha economia mensal?"
- "Onde posso cortar gastos?"
- "Como conseguir renda extra?"
- "O prazo da minha meta é realista?"

O chat utiliza o contexto da simulação para fornecer respostas relacionadas ao planejamento financeiro apresentado.

Também foram implementados:

- Estado de carregamento.
- Exibição das respostas da IA.
- Histórico da conversa.
- Interface de interação contínua.

---

### 📋 Plano de ação

A aplicação transforma as recomendações da IA em ações práticas.

O usuário pode visualizar tarefas relacionadas ao seu planejamento, como:

- Configurar uma aplicação automática.
- Antecipar o pagamento de uma dívida.
- Iniciar uma aplicação financeira.

As ações podem ser selecionadas diretamente na interface.

---

### 🗂️ Histórico de simulações

Todas as simulações são armazenadas localmente e podem ser consultadas posteriormente.

O histórico possui:

- Lista de simulações.
- Indicadores estatísticos.
- Busca.
- Filtros.
- Visualização de detalhes.
- Exclusão de simulações.

---

### 💾 Persistência de dados

As informações das simulações e dados relacionados são armazenados utilizando **LocalStorage**.

Isso permite que os dados permaneçam disponíveis mesmo após atualizar a página.

---

### 🌙 Tema claro e escuro

A aplicação possui suporte a:

- ☀️ Tema claro.
- 🌙 Tema escuro.

A preferência do usuário é persistida no navegador.

---

## 🛠️ Tecnologias utilizadas

### Front-end

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

### Visualização de dados

- Recharts

### Inteligência Artificial

- Google Gemini API
- Engenharia de Prompt

### Persistência

- LocalStorage

### Qualidade e desenvolvimento

- ESLint
- Prettier
- pnpm
- Git
- GitHub
- Vercel

---

## 🧩 Arquitetura do projeto

O projeto foi organizado buscando separar responsabilidades entre componentes, páginas, hooks, serviços, contexto e utilitários.

```text
src/
├── assets/
├── components/
│   ├── charts/
│   ├── chat/
│   ├── dashboard/
│   ├── features/
│   ├── history/
│   ├── layout/
│   ├── shared/
│   └── ui/
├── context/
│   └── theme/
├── data/
├── hooks/
├── pages/
├── services/
├── styles/
├── utils/
└── router.tsx
```

### 🔄 Fluxo da aplicação

```text
Usuário
   │
   ▼
Nova Simulação
   │
   ├── Renda
   ├── Despesas
   ├── Dívidas
   ├── Meta
   └── Prazo
   │
   ▼
Análise Financeira
   │
   ├── Cálculos financeiros
   └── Google Gemini
   │
   ▼
Resultado
   │
   ├── Indicadores
   ├── Dashboard
   ├── Gráficos
   ├── Diagnóstico
   ├── Sugestões
   └── Plano de Ação
   │
   ▼
Chat com IA
   │
   ▼
Histórico
   │
   └── LocalStorage
```

🚀 Como executar o projeto localmente

1. Clone o repositório
   git clone https://github.com/marcinharick23-byte/planejai

2. Acesse a pasta
   cd planejai

3. Instale as dependências
   pnpm install

4. Configure a variável de ambiente

Crie um arquivo .env na raiz do projeto e adicione sua chave da API do Google Gemini:

VITE_GEMINI_API_KEY=SUA_CHAVE_DA_API
🔐 Segurança da chave da API

A chave da API do Google Gemini é utilizada por meio de uma variável de ambiente e não deve ser incluída diretamente no código-fonte nem versionada no GitHub.

⚠️ Importante: nunca compartilhe sua chave da API publicamente ou a inclua em commits do Git.

No ambiente de desenvolvimento, a chave é armazenada localmente no arquivo .env.

Em produção, a variável VITE_GEMINI_API_KEY é configurada nas Environment Variables da Vercel, mantendo a chave fora do repositório.

Desenvolvimento local: .env
Produção: Environment Variables da Vercel
GitHub: nunca recebe a chave

5. Execute o projeto
   pnpm dev

🏗️ Build de produção

Para gerar a versão de produção:
pnpm build
O projeto utiliza:
tsc -b && vite build
A versão final da aplicação é gerada na pasta:
dist/

🌐 Deploy

A aplicação está publicada utilizando Vercel.

O deploy é realizado a partir do repositório GitHub e utiliza as seguintes configurações:
Framework: Vite
Build Command: pnpm build
Output Directory: dist
Install Command: pnpm install

Aplicação online

Planej.ai — Educador Financeiro Inteligente

https://planejai-plum.vercel.app/

🎯 Objetivo do projeto

O objetivo do Planej.ai é demonstrar como tecnologias modernas de Front-end podem ser utilizadas junto à Inteligência Artificial Generativa para criar uma experiência financeira mais personalizada.

Além de cumprir a proposta inicial do desafio da DIO, o projeto foi evoluído para explorar conceitos importantes do desenvolvimento Front-end, como:

Componentização.
Organização de arquitetura.
Hooks customizados.
Gerenciamento de estado.
Context API.
Tipagem com TypeScript.
Consumo de APIs.
Engenharia de Prompt.
Persistência de dados.
Visualização de dados.
Experiência do usuário.
Integração entre Front-end e Inteligência Artificial.

📚 Principais aprendizados

Durante o desenvolvimento do Planej.ai, foram praticados conceitos como:

React e TypeScript
Componentização.
Props e interfaces.
Hooks.
Hooks customizados.
Context API.
Tipagem de dados.
Organização de componentes.
Integração com IA
Consumo da API do Google Gemini.
Construção de prompts.
Estruturação de respostas da IA.
Tratamento de estados de carregamento e erro.
Criação de um chat contextual.
Dados e visualização
Persistência com LocalStorage.
Criação de dashboards.
Gráficos com Recharts.
Transformação de dados financeiros em informações visuais.
UX/UI
Tema claro e escuro.
Estados de carregamento.
Feedback visual.
Interface responsiva.
Organização das informações.
Fluxo de navegação entre simulação, resultado e histórico.
Desenvolvimento
Git e GitHub.
Organização de commits.
Build de produção.
Deploy utilizando Vercel.
Configuração de variáveis de ambiente.

🔮 Possíveis evoluções futuras

O projeto atualmente está funcional e publicado em produção.

Algumas ideias que podem ser exploradas futuramente:

Autenticação de usuários.
Backend próprio.
Banco de dados.
Sincronização das simulações entre dispositivos.
Metas financeiras recorrentes.
Acompanhamento de progresso real.
Notificações financeiras.
Relatórios em PDF.
Melhorias na segurança da integração com a API de IA.
Novos indicadores financeiros.
Migrar a integração com a API do Gemini para um backend ou função serverless, evitando expor a chave da API no bundle do Front-end.

👩‍💻 Desenvolvido por
Márcia Cristina dos Santos

Desenvolvedora Front-end em transição de carreira, com experiência anterior em Marketing Digital e Design Gráfico.

O Planej.ai faz parte da minha jornada de aprendizado em desenvolvimento Front-end e representa a aplicação prática de conceitos de React, TypeScript, APIs, Inteligência Artificial e UX/UI.

🔗 Contato

GitHub: https://github.com/marcinharick23-byte

LinkedIn: https://www.linkedin.com/in/marcia-cristina31/

📄 Licença

Projeto desenvolvido para fins de estudo, aprendizado e portfólio.

```

```
