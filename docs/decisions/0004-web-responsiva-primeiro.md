# ADR 0004: Aplicacao web responsiva primeiro

## Status

Aceita

## Contexto

Jogadores precisam acessar inscricao, status, mesa, codigo da Wizard e ranking principalmente pelo celular. Organizacao e conselho precisam de telas operacionais fortes no navegador. Manter Flutter, web e clientes nativos antes de validar os fluxos aumenta o custo e o risco do primeiro piloto.

## Decisao

Entregar o MVP como uma unica aplicacao web responsiva:

- mobile-first nas jornadas de jogador;
- otimizada para desktop e tablet nas jornadas administrativas;
- acessivel pelo navegador, sem instalacao obrigatoria;
- preparada para consumir uma API que tambem possa atender clientes nativos no futuro.

Flutter, Android e iOS ficam pausados ate que o piloto valide a necessidade e os fluxos do produto.

## Consequencias

- uma unica superficie reduz tempo de entrega, testes e operacao;
- jogadores podem acessar por link em qualquer telefone moderno;
- recursos estritamente nativos e distribuicao por lojas ficam fora do MVP;
- responsividade e acessibilidade passam a ser criterios de aceite, nao melhorias posteriores;
- uma futura retomada de Flutter exigira um novo ADR baseado em evidencias de uso.
