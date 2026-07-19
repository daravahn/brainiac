# Brainiac

Brainiac é uma aplicação web para organizar uma liguinha de Magic: The Gathering no formato Commander multiplayer, substituindo processos hoje manuais como inscrição em eventos, montagem de mesas, validação de resultados e consolidação de rankings.

## Direção atual

O primeiro produto será uma aplicação web responsiva para jogadores, organização e conselho:

- experiência do jogador mobile-first, acessível pelo navegador;
- experiência administrativa otimizada para telas maiores, sem deixar de ser responsiva;
- frontend React com TypeScript;
- API TypeScript executada em Cloudflare Workers;
- PostgreSQL no Supabase Free, acessado pelo Worker via Hyperdrive;
- inscrição pública sem login, com autenticação obrigatória para confirmar a participação no dia do evento;
- frontend e API publicados juntos na Cloudflare para manter um único domínio e um deploy simples;
- Flutter, Android e iOS nativos ficam pausados até o produto web validar os fluxos do piloto.

> A aplicação usa o ecossistema Node.js durante desenvolvimento, build e testes, mas a produção roda no runtime Cloudflare Workers, não em um processo Node.js tradicional.

## Objetivo do primeiro teste

Validar se a aplicação web consegue substituir, com confiança, os fluxos mais trabalhosos do dia a dia da liguinha:

1. inscrição no evento;
2. organização das mesas por rodada;
3. registro e validação de resultados;
4. ranking do dia;
5. ranking geral da season.

## Escopo inicial

- seasons com duração aproximada de 6 meses;
- calendário de eventos temáticos;
- inscrição por evento com confirmação de presença, pedido da Vault, pagamento e deck submetido;
- validação manual dos decks pelo conselho;
- 4 rodadas por evento;
- pods preferencialmente com 4 jogadores, aceitando mesas de 3 quando necessário;
- geração da rodada 1 a partir do ranking geral da season;
- geração das rodadas seguintes a partir do ranking parcial do dia;
- validação de resultados pelo conselho antes de a rodada seguinte ser montada;
- leaderboard do dia e leaderboard geral da season;
- código do evento da Wizard disponível para cópia perto do início do evento.
- login e vínculo da inscrição antes do check-in no dia do evento.

## Documentação

- [Visão do produto](docs/product-brief.md)
- [Regras de negócio](docs/rules.md)
- [Modelo de domínio](docs/domain-model.md)
- [Arquitetura](docs/architecture.md)
- [Estratégia de backlog](docs/backlog.md)
- [Decisões em aberto](docs/open-decisions.md)
- [Decisões arquiteturais](docs/decisions/)
- [GitHub Project — Brainiac](https://github.com/users/daravahn/projects/1)

## Desenvolvimento local

Pré-requisito: Node.js `^20.19.0` ou `>=22.12.0`.

Instale todas as dependências a partir da raiz:

```bash
npm install
```

Inicie a aplicação web e a API juntas:

```bash
npm run dev
```

A aplicação web fica disponível em `http://localhost:5173` e encaminha chamadas de
`/api` para o Worker local em `http://localhost:8787`. A tela inicial consulta
`GET /api/v1/health` e exibe o estado da API.

Para executar cada workspace separadamente, use dois terminais:

```bash
npm run dev --workspace @brainiac/api
npm run dev --workspace @brainiac/web
```

## Build

Gere os builds de todos os workspaces pela raiz:

```bash
npm run build
```

O workspace web executa a verificação de tipos e gera a SPA com Vite. O workspace
da API valida e empacota o Worker com Wrangler em modo `dry-run`, sem publicar.

## Princípios do MVP

- resolver primeiro os fluxos essenciais do jogador, do organizador e do conselho;
- manter o ranking derivado de resultados validados;
- preferir validação manual onde a automação ainda não estiver provada;
- entregar primeiro uma experiência web responsiva bem resolvida;
- manter as regras de negócio independentes do framework e do runtime;
- deixar tracking detalhado de partida para fases posteriores.
