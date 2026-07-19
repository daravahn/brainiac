# Estrategia de backlog

## Fonte de verdade

O [GitHub Project Brainiac](https://github.com/users/daravahn/projects/1) e as issues do repositorio sao a fonte de verdade do trabalho. O Project ja existe, e publico e contem as 22 issues atuais. Este documento define como quebrar e organizar as issues; nao deve virar uma segunda lista de tarefas.

## Tamanho de uma issue

Uma issue pronta para desenvolvimento deve:

- entregar um comportamento observavel ou remover um risco tecnico especifico;
- caber idealmente em 0,5 a 2 dias de trabalho focado;
- tocar uma quantidade pequena e coerente de modulos;
- ter dependencias explicitas;
- ter criterios de aceite verificaveis;
- incluir testes e documentacao necessarios para o proprio recorte;
- poder ser revisada sem depender de uma grande sequencia de mudancas invisiveis.

Issues maiores que 3 dias devem ser tratadas como epic e quebradas antes de entrar em `Ready`. Descobertas de produto ou regra devem terminar em uma decisao documentada, nao em codigo especulativo.

## Formato recomendado

```markdown
## Resultado esperado

Descreva o comportamento ou decisao que passa a existir.

## Escopo

- item incluido;
- item incluido.

## Fora do escopo

- limite importante deste recorte.

## Criterios de aceite

- [ ] criterio observavel;
- [ ] testes relevantes passam;
- [ ] documentacao afetada foi atualizada.

## Dependencias

- issue, decisao ou `Nenhuma`.
```

## Epics do MVP

1. Fundacao e deploy
   - workspace TypeScript;
   - qualidade, testes e CI;
   - Worker com Static Assets;
   - PostgreSQL, Hyperdrive e migrations;
   - observabilidade minima.
2. Identidade e acesso
   - decisao de autenticacao;
   - sessao do usuario;
   - papeis e autorizacao;
   - protecao da inscricao publica e fluxo de reivindicacao.
3. Seasons, eventos e jogadores
   - cadastros administrativos minimos;
   - estados e transicoes;
   - calendario e codigo da Wizard.
4. Inscricoes e decks
   - jornada responsiva do jogador;
   - conferencia do conselho;
   - pagamento manual, Vault e validacao de deck.
5. Rodadas e pods
   - regras pendentes;
   - algoritmo deterministico;
   - fluxo operacional de geracao e publicacao.
6. Resultados e validacao
   - submissao de resultado;
   - empates e eliminacoes;
   - revisao pelo conselho;
   - trilha minima de alteracoes.
7. Standings
   - pontuacao e desempates;
   - ranking do evento;
   - ranking da season;
   - consistencia baseada apenas em resultados validados.
8. Experiencia e preparacao do piloto
   - responsividade e acessibilidade;
   - estados vazios, erros e recuperacao;
   - testes ponta a ponta;
   - checklist e ensaio do evento.

## Fluxo do Project

Manter os status que ja existem:

- `Todo`: ideia ou item valido ainda nao refinado;
- `Ready`: pequeno, sem ambiguidade relevante e sem bloqueio;
- `In progress`: em execucao;
- `In review`: aguardando revisao ou validacao;
- `Done`: criterios de aceite atendidos.

Nao ha volume que justifique separar `Inbox` de `Backlog` agora. Essa divisao so deve ser criada se `Todo` ficar dificil de triar.

Campos existentes que devem ser preservados:

- `Tipo`: Feature, Regra, Infra, UX, Bug;
- `Fase`: MVP, Pos-piloto, Futuro;
- `Prioridade`: Alta, Media, Baixa;
- `Area`: hoje cobre capacidades de dominio.

Ajustes recomendados:

- adicionar somente o campo `Size`: XS, S, M, L;
- manter o campo `Area` para a capacidade principal de negocio e usar labels `area:web`, `area:api`, `area:data` e `area:platform` para cortes tecnicos, que podem ser multiplos;
- usar o campo nativo `Parent issue` e sub-issues para epics, sem criar um campo `Epic` paralelo;
- nao criar um campo `Pilot`: `Fase` e `Prioridade` ja cobrem essa decisao.

Referencia de tamanho:

- `XS`: ate meio dia;
- `S`: ate um dia;
- `M`: ate dois dias;
- `L`: ate tres dias e deve ser reavaliada para quebra.

## Tratamento das issues atuais

As 22 issues existentes cobrem o dominio, mas precisam ser migradas para este formato:

- fechar a #13 depois que as novas ADRs forem publicadas, pois a stack estara formalizada;
- fechar a #15 como substituida pela decisao web responsiva;
- fechar a #21 depois de publicar a decisao Supabase + Hyperdrive e criar issues pequenas de provisionamento, migrations e operacao;
- transformar a #19 em parent issue de fundacao tecnica e retirar referencias a Flutter;
- atualizar a #14 para registrar a regra de inscricao publica, reivindicacao e login obrigatorio antes do check-in;
- transformar a #20 em parent issue da autenticacao Supabase e quebrar Google OAuth, fallback por e-mail, vinculo de inscricao e autorizacao em sub-issues;
- atualizar #17 e #22 para falar em experiencia web responsiva, nao app Flutter/mobile nativo;
- tratar #5 como parent issue do modelo de dominio e quebrar a implementacao por modulo;
- quebrar cada jornada verticalmente entre contrato, regra, persistencia e interface quando isso produzir valor testavel;
- preservar issues de decisao para regras ainda desconhecidas;
- adicionar labels, dependencias e criterios de aceite antes de mover para `Ready`.

## Ordem inicial recomendada

1. fechar regras que bloqueiam o modelo e os algoritmos;
2. criar a fundacao executavel e o deploy vazio na Cloudflare;
3. implementar uma fatia vertical de season/event/jogador;
4. entregar inscricao e conferencia de deck ponta a ponta;
5. entregar rodadas, resultados e standings em fatias pequenas;
6. endurecer experiencia, observabilidade e operacao antes do piloto.
