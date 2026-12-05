# Formulário de Inscrição — Programa Trilhas Inova

Página de inscrição desenvolvida em dupla para o **Desafio 2 do Programa Trilhas Inova**, com layout responsivo em formato de card dividido, CSS modular e validação de formulário em JavaScript.

## Funcionalidades

- Layout responsivo em duas colunas (formulário e painel ilustrativo)
- Cadastro de dados do participante (Nome completo, Data de nascimento, CPF, Sexo, E-mail e Telefone)
- Aceite obrigatório dos Termos e Condições e Política de Privacidade
- Máscaras de formatação e validação de campos com feedback visual de erro
- Estrutura semântica em HTML5 com suporte a acessibilidade (`aria-live`)

## Tecnologias

- **HTML5**
- **CSS3** (CSS Grid, Flexbox e variáveis CSS)
- **JavaScript** (ES Modules, máscaras e validação)

## Estrutura de pastas

```text
├── assets/
│   └── images/ Icons
├── scripts/
│   └── main.js
├── styles/
│   ├── form.css
│   ├── global.css
│   └── layout.css
└── index.html
```

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/jonhsouza-tkc/form-trilhas-inova.git
   
   github-pages: https://jonhsouza-tkc.github.io/form-trilhas-inova/
   ```
2. Abra a pasta no VS Code.
3. Inicie o `index.html` com a extensão **Live Server** (ou outro servidor local), necessário para o carregamento dos módulos JavaScript (`type="module"`).

## Autores

- **Jonh Wesley** — [GitHub] https://github.com/jonhsouza-tkc
- **SARA SOUSA** — [GitHub] https://github.com/ssalmeida-sara
