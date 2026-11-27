// Conta de anúncios consultada e quais campanhas entram neste painel.
// FILTRO_CAMPANHAS (variável na Vercel) muda o trecho do nome usado para achar as campanhas da mentoria (perpétuo).
module.exports = [
  { slug: 'mentoria', id: '753678056854111', nome: 'Mentoria Marmorizou · Perpétuo', filtro: (process.env.FILTRO_CAMPANHAS || 'MENTORIA').trim() },
];
