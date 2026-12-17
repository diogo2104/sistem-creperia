# Sistema Creperia

**Resumo técnico:** Protótipo de gestão para alimentação com React e Rails.

**Para revisão de código:** [Arquitetura](docs/architecture-overview.md) · [Segurança](SECURITY.md) · [Revisão em andamento](https://github.com/diogo2104/sistem-creperia/pull/1) · [CI](https://github.com/diogo2104/sistem-creperia/actions)

**Validação (17/12/2026):** A revisão inclui regras de valores e lockfile frontend; Ruby/Bundler, persistência e autorização pendentes. As alterações do PR não equivalem a uma versão homologada.

Protótipo de gestão comercial para estabelecimentos do ramo alimentício, com interface React e estrutura de backend Ruby on Rails.

## Estado atual

- A interface apresenta telas de vendas, produtos, estoque, relatórios, usuários e configurações, com dados demonstrativos.
- A entrada na demonstração é apenas um controle de navegação local; não há autenticação nem autorização real.
- O backend possui rotas e arquivos reservados para controllers, modelos e serviços. Os controllers e modelos comerciais permanecem incompletos e não há migrações comerciais versionadas.
- Nesta revisão foram implementados serviços Ruby isolados para cálculo de pedidos em centavos e cálculo proposto de saldo de estoque com BigDecimal. Eles ainda não são chamados por endpoints nem persistem dados.
- O frontend demonstrativo passa a calcular totais e troco em centavos.

**Não utilizar com dados reais ou para operar um estabelecimento.** Não há homologação comercial.

## Tecnologias

React, TypeScript, Vite, Ruby on Rails, PostgreSQL e Docker Compose.

## Executar a demonstração web

```sh
cd frontend
npm ci
npm run dev
```

Abra a URL exibida pelo Vite. O frontend não necessita de banco de dados para a demonstração. A branch de revisão inclui um lockfile npm v3 obtido de um manifesto idêntico (conferido por hash Git); a instalação com `npm ci` e a build integral ainda precisam ser executadas e validadas. Não informe dados reais.

## Backend planejado

A configuração Docker Compose prevê PostgreSQL e API na porta 3000. A inicialização completa ainda requer conciliar a versão Ruby do Gemfile e Dockerfile (3.3.0) com a indicada em .ruby-version (4.0.2), além de reconstruir e verificar o Gemfile.lock em ambiente controlado. Não há garantia de que `docker compose up --build` funcione com o estado atual. Não utilize as credenciais de desenvolvimento em produção.

Quando a API for implementada, configure `CORS_ALLOWED_ORIGINS` com origens exatas separadas por vírgula, por exemplo `http://localhost:5173`. Sem configuração, não há permissão CORS. CORS não substitui autenticação.

## Testes isolados

Com Ruby 3.3 e Minitest disponível e Node.js 22, na raiz:

```sh
ruby backend/test/unit/domain_test.rb
node --experimental-strip-types --test frontend/tests/money.test.mjs
```

Os testes não precisam de Rails inicializado, PostgreSQL ou dependências npm. Verificam cálculos, entradas inválidas, estoque insuficiente e troco. A CI proposta executa sintaxe Ruby e esses testes. A build integral do frontend e a execução Rails com PostgreSQL precisam ser validadas separadamente.

## Estrutura

- `backend/`: estrutura Rails e serviços isolados.
- `frontend/`: interface demonstrativa React.
- `docs/architecture.md`: arquitetura atual, proposta e critérios de integração.

**Autor:** Diogo Alessandro de Paula.

## Configuração segura do Docker Compose (proposta em revisão)

Antes de executar `docker compose up --build`, defina `POSTGRES_PASSWORD` no ambiente do terminal ou em um arquivo `.env` local ignorado pelo Git. Use uma senha exclusiva e forte; não publique o valor. O Compose desta revisão rejeita senha ausente ou vazia. Exemplo para criar uma senha local (não cole a saída no Git): `openssl rand -hex 32`.

Em instalações existentes, alterar a variável não redefine automaticamente a senha do usuário no volume PostgreSQL. Faça backup e coordene a rotação da credencial no banco antes de alterar o ambiente; não remova volumes para corrigir autenticação. Esta mudança está sujeita à validação de inicialização e conexão com Docker/PostgreSQL.
