# Arquitetura

## Direção

O MVP será um monólito modular web em TypeScript, publicado na Cloudflare como uma SPA estática acompanhada de uma API em Worker. O mesmo produto web atenderá jogadores, organização e conselho com composições responsivas próprias para cada contexto.

Flutter fica pausado. A arquitetura deve permitir que um cliente nativo seja criado no futuro consumindo os mesmos contratos HTTP, sem pagar agora o custo de manter outra superfície.

## Runtime e restrição de hospedagem

O projeto usa Node.js para desenvolvimento, scripts, build, migrations e testes. Em produção, a API roda no runtime Cloudflare Workers com compatibilidade Node.js habilitada; ela não roda como um servidor Node.js persistente.

Essa distinção importa porque o plano Workers Free possui limites de CPU e requisições. A arquitetura evita SSR no MVP, mantém o frontend como arquivos estáticos e reserva o Worker para `/api/*`.

Limites verificados em 18 de julho de 2026:

- assets estáticos são gratuitos e ilimitados;
- até 100.000 invocações de Worker por dia;
- até 10 ms de CPU por requisição no Workers Free;
- até 100.000 consultas por dia via Hyperdrive Free.

Esses números precisam ser conferidos novamente antes do piloto e monitorados em produção.

## Componentes

### Aplicação web

- React, Vite e TypeScript;
- SPA responsiva servida como Static Assets pelo Cloudflare Worker;
- rotas do jogador desenhadas mobile-first;
- rotas administrativas desenhadas para produtividade em desktop e tablet;
- comunicação com a API no mesmo domínio por `/api`;
- sem SSR no primeiro corte, reduzindo complexidade e consumo de CPU no plano gratuito.

### API

- Hono e TypeScript em Cloudflare Workers;
- API HTTP versionada em `/api/v1`;
- autenticação, autorização, orquestração de casos de uso e acesso ao banco;
- validação dos limites de entrada na borda;
- erros de domínio traduzidos para respostas HTTP consistentes;
- regras de negócio sem dependência direta de Hono, React ou Cloudflare.

### Domínio

- módulos por capacidade de negócio, não por tipo técnico global;
- entidades e regras para players, seasons, events, registrations, decks, rounds, pods, results e standings;
- standings calculados a partir de resultados validados;
- operações críticas executadas em transações PostgreSQL;
- algoritmos de pontuação e formação de pods cobertos por testes unitários determinísticos.

### Persistência

- PostgreSQL gerenciado no Supabase Free;
- Cloudflare Hyperdrive para conexão, pooling e acesso do Worker ao PostgreSQL;
- Drizzle ORM para schema, consultas tipadas e migrations;
- migrations executadas por CLI ou CI usando conexão direta com o banco, nunca durante uma requisição do Worker;
- Hyperdrive sem cache automático para leituras operacionais sensíveis à consistência, salvo decisão explícita por consulta.

## Estrutura pretendida do repositório

```text
apps/
  web/          # React SPA
  api/          # Hono/Cloudflare Worker e composição da aplicação
packages/
  domain/       # regras de negócio puras
  contracts/    # schemas e tipos compartilhados entre API e web
  database/     # schema Drizzle, repositórios e migrations
  config/       # configurações compartilhadas de TypeScript e qualidade
docs/
  decisions/    # ADRs
```

O workspace usará `npm workspaces`, seguindo o padrão já adotado no Omphalos. A separação é para impor fronteiras claras, não para criar microserviços: haverá um único produto, um único banco e um deploy coordenado.

## Fluxo de uma requisição

1. O navegador recebe a SPA diretamente dos Static Assets da Cloudflare.
2. A SPA chama `/api/v1/...` no mesmo domínio.
3. O Worker autentica, valida a entrada e executa o caso de uso.
4. O repositório acessa o PostgreSQL por uma binding do Hyperdrive.
5. A API devolve um contrato validado para o frontend.

## Autenticação e autorização

O fluxo separa inscrição de identidade:

1. qualquer pessoa pode preencher a inscrição pública sem criar conta;
2. a inscrição registra nome e e-mail de contato, mas ainda não concede identidade nem permissão;
3. antes do check-in, o jogador autentica pelo Supabase Auth;
4. a aplicação vincula a inscrição ao `Player` quando o e-mail verificado corresponde ou quando um token de reivindicação é validado;
5. divergências são resolvidas manualmente por organização ou conselho;
6. somente uma inscrição vinculada a uma conta autenticada pode fazer check-in e participar do evento.

Google OAuth será o método principal. Login por e-mail com OTP ou magic link será o fallback para quem não usa Google. A inscrição pública terá Cloudflare Turnstile, rate limiting e regra de unicidade por evento para reduzir abuso e duplicidade.

- Supabase Auth prova a identidade externa; a aplicação continua sendo a fonte de verdade para papéis e autorização;
- os papéis mínimos são `player`, `admin_conselho` e `admin_geral`;
- autorização será aplicada por caso de uso, não apenas por visibilidade de tela;
- o subject imutável do provedor identifica a conta; e-mail não será chave primária da identidade;
- um e-mail verificado pode auxiliar o vínculo, mas haverá trilha de auditoria e correção administrativa;
- formulário público não poderá confirmar pagamento, aprovar deck, fazer check-in ou acessar dados administrativos.

## Deploy e ambientes

- `local`: Vite e Wrangler, com PostgreSQL local ou branch de desenvolvimento;
- `preview`: deploy por pull request com configuração própria; o isolamento de banco será decidido antes de habilitar escrita em previews;
- `production`: Worker com Static Assets, domínio único e Hyperdrive conectado ao PostgreSQL de produção;
- segredos ficam em bindings/secrets da Cloudflare e no provedor de CI, nunca no repositório;
- deploy de aplicação e execução de migrations são passos separados e observáveis.

## Observabilidade mínima

- logs estruturados com request id;
- captura de erros sem dados pessoais ou segredos;
- health check da API sem consulta desnecessária ao banco;
- acompanhamento de invocações, CPU e erros do Worker;
- acompanhamento de consultas, conexões e armazenamento no provedor PostgreSQL;
- alertas manuais de capacidade antes de qualquer limite gratuito comprometer um evento.

## Estratégia de testes

- unitários para domínio, pontuação, desempates e formação de pods;
- integração dos repositórios contra PostgreSQL real;
- testes de contrato para endpoints da API;
- componentes e fluxos críticos da web;
- ponta a ponta para inscrição, geração de rodada, validação de resultado e standings.

## Fora desta decisão

- biblioteca visual e design system;
- adoção futura de PWA instalável ou notificações push;
- retomada de Flutter e aplicativos nativos.

## Referências técnicas

- [Cloudflare Workers: React + Vite](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/)
- [Cloudflare Workers: Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare Workers: limites da plataforma](https://developers.cloudflare.com/workers/platform/limits/)
- [Cloudflare Hyperdrive: visão geral](https://developers.cloudflare.com/hyperdrive/)
- [Cloudflare Hyperdrive: preços e cota gratuita](https://developers.cloudflare.com/hyperdrive/platform/pricing/)
- [Cloudflare Hyperdrive: conexão com PostgreSQL](https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/)
- [Cloudflare Workers: integração com Supabase](https://developers.cloudflare.com/workers/databases/third-party-integrations/supabase/)
- [Supabase: conexão com PostgreSQL](https://supabase.com/docs/guides/database/connecting-to-postgres)
