# ADR 0006: Supabase e identidade separada da inscricao publica

## Status

Aceita

## Contexto

A inscricao precisa ter o menor atrito possivel, mas uma pessoa so pode jogar no dia do evento depois de provar sua identidade. O projeto tambem precisa de PostgreSQL gerenciado compativel com Cloudflare Hyperdrive e com plano gratuito para o piloto.

O Heimdall ja adotou Supabase Free como PostgreSQL do beta. Reutilizar esse conhecimento reduz variacao operacional. A integracao Supabase Postgres com Hyperdrive e oficialmente suportada pela Cloudflare.

## Decisao

- usar Supabase Free como provedor PostgreSQL inicial;
- usar Supabase Auth para identidade;
- manter a inscricao publica sem login;
- exigir autenticacao e vinculo da inscricao antes do check-in;
- oferecer Google OAuth como metodo principal e e-mail OTP ou magic link como fallback;
- vincular automaticamente por e-mail verificado ou token de reivindicacao, com correcao administrativa auditavel;
- manter papeis e autorizacao no dominio da aplicacao, sem confiar apenas em metadata do provedor;
- proteger a inscricao publica com Turnstile, rate limiting e controles de duplicidade.

## Consequencias

- o jogador nao precisa criar conta para demonstrar interesse e enviar o deck;
- a operacao do evento tem uma identidade confiavel antes de incluir o jogador na rodada;
- o modelo precisa aceitar inscricoes temporariamente sem `player_id`;
- o fluxo de reivindicacao passa a ser uma fatia obrigatoria do MVP;
- Supabase concentra banco e identidade, enquanto a aplicacao e a API continuam hospedadas na Cloudflare;
- limites e politica de pausa do plano gratuito precisam ser monitorados antes de cada evento;
- trocar de provedor exigira preservar os identificadores internos e remapear as identidades externas.
