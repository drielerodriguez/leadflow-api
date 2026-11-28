
# ADR 0001 — Escolha do banco de dados SQLite

## Status

Aceito.

## Contexto

O LeadFlow API é um projeto de nível B,
com domínio único voltado ao gerenciamento
e à qualificação de leads comerciais.

Precisamos de um banco de dados simples,
persistente e de fácil configuração.

## Decisão

Utilizar SQLite com a biblioteca better-sqlite3
e aplicar o Repository Pattern para separar
o acesso aos dados das regras de negócio.

## Alternativa considerada

PostgreSQL.

Embora seja adequado para sistemas com maior
volume e concorrência, exigiria a configuração
de um serviço adicional de banco de dados.

## Justificativa

O SQLite foi escolhido por apresentar:

- Configuração simplificada.
- Persistência dos dados em arquivo.
- Facilidade de integração com Docker.
- Suporte a bancos em memória para testes.
- Adequação ao escopo do Projeto B.

## Consequências positivas

- Menor complexidade operacional.
- Facilidade de manutenção.
- Testes isolados do banco de produção.
- Separação de responsabilidades.

## Limitações

- Menor capacidade de escrita concorrente.
- Limitações para escalabilidade horizontal.

Caso o sistema cresça, a migração para
PostgreSQL poderá ser reavaliada.
