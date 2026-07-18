# Visao do produto

## Problema

A liguinha hoje depende de processos manuais para:

- coletar inscricoes antes do evento;
- conferir pagamento e decks;
- montar mesas;
- validar resultados em papel;
- recalcular rankings.

Essas atividades consomem tempo do organizador e do conselho, aumentam a chance de erro e dificultam evoluir a experiencia da liguinha ao longo das seasons.

## Proposta

Criar uma aplicação web responsiva para apoiar a operação completa dos eventos:

- antes do evento, os jogadores se inscrevem e enviam as informacoes necessarias;
- durante o evento, o organizador gera mesas e acompanha as rodadas;
- o conselho valida resultados e decks;
- perto do início do evento, os jogadores conseguem copiar o código da Wizard no navegador;
- ao final, o sistema atualiza automaticamente o ranking do dia e da season;
- a experiência do jogador funciona bem no celular, sem exigir instalação;
- organização e conselho usam a mesma aplicação com telas adequadas a desktop e tablet;
- a inscrição é pública, mas o jogador precisa autenticar e vincular sua inscrição antes de participar no dia do evento.

## Publico principal

- organizador da liguinha;
- membros do conselho;
- jogadores participantes.

## MVP

O primeiro teste precisa permitir:

1. criar seasons e eventos;
2. cadastrar jogadores;
3. receber inscricoes por evento;
4. registrar presenca, pedido da Vault, pagamento e deck;
5. validar decks manualmente;
6. gerar pods para as 4 rodadas;
7. registrar e validar resultados;
8. exibir codigo da Wizard copiavel perto do inicio do evento;
9. exibir ranking do dia;
10. atualizar ranking geral da season.

## Fora do MVP

- aplicativos Flutter, Android e iOS nativos;
- tracking detalhado da partida;
- verificacao automatica de preco dos decks;
- estatisticas avancadas;
- notificacoes;
- suporte a multiplos formatos alem do Commander multiplayer.

## Evolucao prevista

- historico pessoal de participacao e decks;
- verificacao automatizada de budget;
- suporte a dia de troca de decks;
- analytics da season;
- pagina publica de standings;
- tracking de partidas em tempo real;
- reavaliacao de Flutter e clientes nativos depois da validacao do produto web.
