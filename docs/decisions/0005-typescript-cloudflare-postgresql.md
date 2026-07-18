# ADR 0005: TypeScript, Cloudflare Workers e PostgreSQL

## Status

Aceita

## Contexto

O MVP precisa de uma stack pequena, compartilhada entre frontend e backend, com deploy compativel com o plano gratuito da Cloudflare. O dominio exige persistencia relacional e transacoes, e PostgreSQL foi escolhido como banco.

A Cloudflare nao oferece PostgreSQL nativo. Workers tambem nao sao processos Node.js tradicionais, embora suportem APIs do ecossistema Node por uma camada de compatibilidade.

## Decisao

Adotar:

- React, Vite e TypeScript para a SPA;
- Hono e TypeScript para a API em Cloudflare Workers;
- Static Assets e API no mesmo projeto Cloudflare;
- PostgreSQL em provedor gerenciado externo;
- Cloudflare Hyperdrive entre Worker e PostgreSQL;
- Drizzle ORM para schema, consultas e migrations;
- `npm workspaces` em um monolito modular, seguindo o padrao do Omphalos.

Migrations e tarefas administrativas rodam em Node.js por CLI ou CI. O caminho de requisicao da aplicacao roda no runtime Workers.

## Consequencias

- web e API compartilham linguagem, contratos e ferramentas;
- assets estaticos nao consomem a cota de invocacoes do Worker;
- a API precisa respeitar o limite de CPU do Workers Free e evitar processamento pesado;
- o banco gera uma segunda conta e um segundo conjunto de limites operacionais;
- conexoes e consultas precisam ser desenhadas para ambiente serverless;
- bibliotecas que dependem de um processo Node.js completo devem ser validadas antes da adocao;
- o provedor PostgreSQL e a identidade sao definidos separadamente na [ADR 0006](0006-supabase-identidade-inscricao-publica.md).
