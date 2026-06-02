# Desafio Martech - Landing Page com Captura de Leads

## Sobre o projeto

Este projeto consiste em uma landing page para captura de leads, integrada a uma API mock responsável por receber os dados enviados pelo formulário.

Além da captura de leads, foram implementados eventos de tracking para simular uma ferramenta de analytics/tag manager.

## Funcionalidades

- Landing Page responsiva
- Captura de nome e e-mail
- Envio dos dados para API mock
- Tracking de page_view
- Tracking de form_submission
- Registro dos eventos via console.log

## Tecnologias utilizadas

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express
- CORS

## Como executar

### Backend

```bash
cd backend
npm install
npm start
```

Servidor disponível em:

```text
http://localhost:3000
```

### Frontend

Abra o arquivo:

```text
frontend/index.html
```

em seu navegador.

## Eventos rastreados

### page_view

Disparado ao carregar a página.

### form_submission

Disparado ao enviar o formulário com sucesso.
