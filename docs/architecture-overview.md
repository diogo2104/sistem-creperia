# Arquitetura e escopo técnico

## Organização do código

frontend/src/app/pages: interface de gestão demonstrativa; backend/config/routes.rb: rotas previstas; backend/app/models e services: estrutura inicial.

## Fluxo de execução

```text
React --> estado local; Rails --> integração futura com PostgreSQL
```

## Estado da implementação

Não existe autenticação ou persistência comercial homologada. PR #1 propõe serviços isolados de cálculo; não são endpoints integrados.

A descrição considera a branch principal e identifica separadamente propostas em revisão. Um pull request não comprova que uma alteração foi integrada ou testada.

## Validação para entrega

Reconciliar Ruby, Gemfile.lock e .ruby-version, gerar lockfile npm, executar build e testes de domínio; implementar migrações, autorização e finalização transacional antes de dados reais.

## Decisões de manutenção

Preservar compatibilidade e arquivos de usuários, revisar alterações por pull request quando houver impacto funcional e registrar somente resultados de testes efetivamente executados. Não incluir credenciais, dados de clientes ou artefatos de produção no repositório.
