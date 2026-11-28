
# Relatório de desempenho — LeadFlow API

## Objetivo

Avaliar o desempenho da API de gerenciamento
de leads comerciais utilizando um smoke test
com Grafana k6.

## Ambiente

- Windows.
- Docker Compose.
- Node.js.
- SQLite.
- Grafana k6.

## Configuração do teste

- Endpoint: GET /leads.
- Usuários virtuais simultâneos: 5.
- Duração: 30 segundos.
- Intervalo entre requisições: 1 segundo.

## SLO — Objetivos de nível de serviço

- Tempo de resposta p95 inferior a 200 ms.
- Taxa de falhas inferior a 1%.

## Resultados obtidos

| Indicador | Resultado |
|---|---:|
| Total de requisições | 150 |
| Requisições por segundo | 4,91 |
| Tempo médio | 13,74 ms |
| Tempo mínimo | 3,06 ms |
| Mediana | 6,92 ms |
| Tempo máximo | 285,63 ms |
| p90 | 14,20 ms |
| p95 | 20,36 ms |
| Taxa de falhas | 0% |
| Iterações interrompidas | 0 |

## Análise

O p95 ficou aproximadamente 90% abaixo
do limite estabelecido de 200 ms.

Nenhuma das 150 requisições apresentou
falha HTTP.

As duas metas de desempenho foram atingidas.

## Limitações

O teste foi realizado em ambiente local,
com baixa carga e apenas um endpoint.
Os resultados não garantem o mesmo
desempenho em produção.

## Melhorias futuras

- Testes com maior volume de usuários.
- Paginação na listagem de leads.
- Testes de operações de escrita.
- Monitoramento contínuo das métricas.

## Conclusão

A API atingiu os objetivos de desempenho
estabelecidos para o cenário avaliado.
