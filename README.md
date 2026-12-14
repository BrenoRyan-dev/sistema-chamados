# Sistema de Chamados

Projeto acadêmico de um sistema simples para abertura e acompanhamento de chamados, desenvolvido com **React**, **JavaScript**, **HTML** e **CSS**.

## Funcionalidades

1. Abrir um chamado
2. Informar título e descrição
3. Escolher a prioridade (Baixa, Média ou Alta)
4. Alterar o status (Aberto, Em andamento ou Resolvido)
5. Listar e excluir chamados

Os chamados ficam salvos no navegador (localStorage), então não se perdem ao atualizar a página.

## Tecnologias

- HTML e CSS
- JavaScript
- React 18
- Vite (para rodar o projeto em desenvolvimento)

## Como executar

É necessário ter o [Node.js](https://nodejs.org/) instalado.

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Estrutura de pastas

```
sistema-chamados/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── componentes/
    │   ├── Cabecalho.jsx
    │   ├── FormularioChamado.jsx
    │   ├── ListaChamados.jsx
    │   └── ItemChamado.jsx
    ├── estilos/
    │   ├── global.css
    │   ├── cabecalho.css
    │   ├── formulario.css
    │   └── lista.css
    └── utils/
        └── armazenamento.js
```
