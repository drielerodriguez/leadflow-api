
# LeadFlow API — Projeto B

Projeto final do curso Full Cycle.

API de gerenciamento e qualificação de leads comerciais.

## Objetivo

Permitir o cadastro, a consulta, a qualificação
e a exclusão de leads comerciais.

## Tecnologias utilizadas

- Node.js
- Express
- SQLite
- Docker Compose
- Vitest
- ESLint
- GitHub Actions
- Pino
- Prometheus

## Como executar

docker compose up --build -d

A API estará disponível em http://localhost:3000.

## Como testar

npm ci
npm run lint
npm run test:coverage

## Resultados locais

- 14 testes automatizados aprovados.
- 95% de cobertura de linhas.
- 90% de cobertura de ramificações.
- 95,83% de cobertura de funções.
- ESLint sem erros.

## Arquitetura

Separação de responsabilidades seguindo os
princípios SOLID e o Repository Pattern.
