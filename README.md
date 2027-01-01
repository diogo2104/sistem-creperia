# Sistema Creperia
 
**Resumo técnico:** Protótipo de gestão para alimentação com React e Rails.

**Para revisão de código:** [Arquitetura](docs/architecture-overview.md) · [Segurança](SECURITY.md) · [Revisão em andamento](https://github.com/diogo2104/sistem-creperia/pull/1) · [CI](https://github.com/diogo2104/sistem-creperia/actions)

**Validação (17/12/2026):** A revisão inclui regras de valores e lockfile frontend; Ruby/Bundler, persistência e autorização pendentes. As alterações do PR não equivalem a uma versão homologada.

Projeto de gestão comercial para estabelecimentos do ramo alimentício, com frontend web e backend Ruby on Rails.

## Escopo identificado no código
- Rotas de login, usuários, categorias e produtos.
- Pedidos, itens, pagamentos, finalização e cancelamento.
- Movimentações de estoque e dashboard.
- Modelos e serviços para operações comerciais.

A implementação integral, autorização e persistência de cada fluxo precisam ser homologadas antes de produção.

## Tecnologias
React, TypeScript, Vite, Ruby on Rails, PostgreSQL e Docker Compose.

## Desenvolvimento local
Na raiz, suba o banco e backend:

```sh
docker compose up --build
```

Em outro terminal:

```sh
cd frontend
npm install
npm run dev
```

A API está configurada na porta 3000. Consulte `docker-compose.yml` para os serviços e `backend/config/routes.rb` para as rotas.

## Estrutura
- `backend/`: API, modelos, controllers, serviços e configuração do banco.
- `frontend/`: interface React.
- `docker-compose.yml`: ambiente local.

## Segurança e produção
Os valores de banco presentes na configuração atual são destinados ao ambiente de desenvolvimento e não devem ser reutilizados em produção. Configure credenciais próprias, autenticação, autorização, TLS e backups antes de implantar. Nunca publique arquivos `.env` reais.

**Autor:** Diogo Alessandro de Paula.
