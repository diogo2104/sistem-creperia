# Arquitetura e critérios de integração

## Estado observado

```mermaid
flowchart LR
    UI[React: demonstração] --> State[Estado local e dados simulados]
    Rails[Estrutura Rails] --> Domain[Serviços isolados de cálculo]
    Rails -. integração pendente .-> DB[(PostgreSQL)]
    UI -. integração pendente .-> Rails
```

A demonstração não é um sistema autenticado. Não existe contrato API homologado, migração comercial versionada ou persistência confirmada. Arquivos vazios são estrutura inicial, não funcionalidades entregues.

## Regras implementadas nesta revisão

- PedidoTotalService.call: itens com preço de catálogo em centavos, quantidade inteira positiva e opcionais em centavos; rejeita valores negativos, inválidos ou fora do limite. O preço deve ser obtido do catálogo no servidor.
- EstoqueService.call: saldos e consumos em unidade de medida compatível, tratados com BigDecimal; agrega o efeito de consumos repetidos e rejeita estoque insuficiente sem alterar a entrada. Não reserva estoque nem grava banco.
- Frontend: cálculo demonstrativo de linhas, total e troco em centavos. Pagamentos por cartão e PIX permanecem simulados.

## Próximas integrações (não implementadas)

1. Reconciliar Ruby, Gemfile e lockfile; gerar lockfile npm a partir de dependências verificadas.
2. Definir esquema PostgreSQL, constraints, chaves estrangeiras e migrações para usuários, produtos, receitas, ingredientes, pedidos, itens e pagamentos. Não inferir esquema existente.
3. Implementar autenticação real com hash de senha, sessões ou tokens de curta duração, autorização por função e limitação de tentativas. Não confiar em estado do navegador.
4. Implementar finalização transacional: consultar preços e receitas no servidor, bloquear saldos por ID em ordem estável, validar disponibilidade, registrar movimentações e confirmar pedido e pagamento atomicamente. Definir idempotência e regras de estorno antes de uso real.
5. Integrar frontend por contratos documentados, com estados de carregamento, erros e dados persistentes; remover mocks de ambientes comerciais.
6. Validar concorrência, rollback, duplicação de pagamentos, unidades de estoque, acesso indevido e recuperação de falhas com PostgreSQL isolado.

## Critério de aprovação

Testes isolados não demonstram uma venda persistida. Antes de integrar alterações a main, revisar o diff, atualizar a branch sem perder alterações concorrentes, confirmar CI e build frontend, testar Rails e PostgreSQL, e realizar homologação com dados fictícios. Não abrir o backend a dados reais antes de autenticação e autorização.
