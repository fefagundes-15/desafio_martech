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


# Questões Teóricas

## 1. Growth & Otimização (CRO)

Para otimizar a taxa de conversão da landing page, eu realizaria um teste A/B alterando elementos que impactam diretamente a decisão do usuário.

Exemplos:

- Alterar o texto do botão de "Quero Saber Mais" para "Receber Demonstração".
- Testar diferentes títulos e propostas de valor.
- Reduzir ou aumentar a quantidade de informações na página.

As principais métricas acompanhadas seriam:

- Taxa de conversão (visitantes → leads)
- Cliques no botão de envio
- Quantidade de leads gerados
- Taxa de abandono do formulário

O objetivo seria identificar qual versão gera mais conversões com significância estatística.

---

## 2. Dados & Analytics

Para identificar a origem dos leads, utilizaria parâmetros UTM nas campanhas.

Exemplos:

- utm_source=google
- utm_source=meta
- utm_source=influencer

Ao acessar a landing page, os parâmetros seriam capturados e enviados juntamente com os dados do formulário.

Exemplo:

```json
{
  "nome": "Felipe",
  "email": "felipe@email.com",
  "utm_source": "google",
  "utm_medium": "cpc",
  "utm_campaign": "campanha_x"
}
```

Dessa forma seria possível construir o funil de aquisição:

Visitantes → Leads → Oportunidades → Clientes

e analisar a performance de cada canal.

---

## 3. Arquitetura & Integrações

O fluxo de integração com um CRM como HubSpot ou RD Station seria:

1. Usuário preenche o formulário da landing page.
2. O frontend envia os dados para a API.
3. A API valida os dados recebidos.
4. A API envia os dados para a API do CRM.
5. O CRM cria ou atualiza o contato.
6. Fluxos de automação e nutrição são disparados automaticamente.
7. As equipes de marketing e vendas passam a acompanhar o lead dentro do CRM.

Esse modelo permite centralizar os leads, automatizar o relacionamento e acompanhar toda a jornada do cliente.