# Painel · Mentoria Marmorizou · Perpétuo

Painel ao vivo da campanha perpétua da Mentoria (Meta Ads), para a equipe da Marmorizou.

## O que mostra
- Investido, leads (cadastros), custo por lead e quantos cliques viram lead, sempre comparando com o período anterior do mesmo tamanho.
- Criativos com capa (clica e assiste), leads, custo por lead, investido, cliques, CTR e sinal de Escalar/Manter/Otimizar/Pausar.
- Públicos (conjuntos de anúncios) e dia a dia, com a média do período anterior como referência.

Entram as campanhas da conta PORTAL MARMORIZOU | CA 02 | CARTÃO (753678056854111) com **"MENTORIA"** no nome.

## Variáveis na Vercel
| Variável | Valor |
|---|---|
| `META_ACCESS_TOKEN` | o mesmo token do painel da imersão (Sensitive) |
| `FILTRO_CAMPANHAS` | opcional: trecho do nome das campanhas (padrão `MENTORIA`) |

Não precisa de banco de dados.

## Limites do Meta
Uma abertura faz 2 a 3 consultas (o período anterior vem na mesma consulta do dia a dia). Cache de 5 minutos; "Atualizar" no máximo 1 vez por minuto; se o Meta pedir pausa, mostra os últimos dados com aviso.

## Testes
`npm test`
