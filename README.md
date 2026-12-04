# Foco | Landing Page

**Tema:** app fictício de organização de estudos para estudantes.

## Descrição

Landing page de página única criada como atividade da disciplina. O "Foco" é um produto fictício que ajuda estudantes a organizar metas, provas e sessões de estudo. A página apresenta o produto, seus benefícios, depoimentos, perguntas frequentes e um formulário de lista de espera.

## Funcionalidades React

- **Componentes:** `Header`, `Hero`, `Benefits`, `BenefitCard`, `Testimonials`, `Faq`, `Contact` e `Footer`, cada um em seu arquivo.
- **Props:** `BenefitCard` é reutilizado com dados diferentes (ícone, título e descrição).
- **Estado (`useState`):** menu mobile que abre e fecha, perguntas frequentes expansíveis e formulário com validação simples.
- **Listas com `map`:** menu, benefícios, depoimentos e perguntas, todos com `key` única e estável.
- **Responsividade:** layout adaptado para celular, tablet e computador com CSS (media queries, grid e flexbox).

## Tecnologias

- React
- Vite
- JavaScript (JSX)
- CSS

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão 20 ou superior).

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/landing-page-foco.git
cd landing-page-foco

# 2. Instalar as dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço mostrado no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção: `npm run build`.

## Estrutura

```
src/
├── components/   # Componentes da página
├── data/         # Dados de texto (menu, benefícios, depoimentos, FAQ)
├── styles/       # CSS global
├── App.jsx
└── main.jsx
```

## Autor

Aluno: **SEU NOME COMPLETO**
