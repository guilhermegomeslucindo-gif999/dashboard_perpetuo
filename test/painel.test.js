// Testes sem rede com o Meta simulado. Rode com: npm test
const assert = require('assert');
const { montar } = require('./mockmeta.js');
process.env.META_ACCESS_TOKEN = 'TOKEN_DE_TESTE';
const W = '[QH4] [LEADS - WPP] [IMERSAO MARMORIZOU CAMP 27]', P = '[QH4] [LEADS] [MENTORIA]';
const row = (campaign, adset_name, ad_name, spend, lead) => ({ campaign, adset_name, ad_name, spend, impressions: spend * 40, reach: spend * 25, link_clicks: Math.round(spend / 3), actions_onsite_conversion_messaging_conversation_started_7d: 0, actions_offsite_conversion_fb_pixel_lead: lead });
const RAW = {
  criativos: [row(W, '[PUB QUENTE]', 'AD VID - 1', 100, 0), row(P, '[ABERTO]', 'AD VID - 2', 300, 20), row(P, '[PUB QUENTE]', 'AD IMG - 1', 200, 6)],
  diario: [{ date: '2026-10-20', campaign: P, spend: 90, impressions: 3000, link_clicks: 40, actions_offsite_conversion_fb_pixel_lead: 3 }, { date: '2026-11-20', campaign: P, spend: 50, impressions: 2000, link_clicks: 20, actions_offsite_conversion_fb_pixel_lead: 4 }, { date: '2026-11-21', campaign: W, spend: 80, impressions: 3000, link_clicks: 40 }],
};
function chama(handler, req) { return new Promise((ok) => { const res = { headers: {}, statusCode: 200, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = JSON.parse(b); ok(this); } }; handler(req, res); }); }
(async () => {
  const dados = require('../api/dados.js');
  global.fetch = montar(RAW);
  const r = await chama(dados, { query: { start: '2026-11-01', end: '2026-11-30' } });
  assert.strictEqual(r.statusCode, 200, JSON.stringify(r.body));
  const b = r.body;
  assert.ok(b.anuncios.length === 2 && b.anuncios.every((a) => a.campanha.includes('MENTORIA')), 'só a mentoria');
  assert.strictEqual(b.campanhas[0].chave, 'lead_site'); assert.strictEqual(b.campanhas[0].conv.lead_site, 26);
  assert.deepStrictEqual(b.periodo.anterior, { start: '2026-10-02', end: '2026-10-31' });
  assert.strictEqual(b.dias.length, 2, 'dias do período e do anterior, sem a imersão');
  console.log('OK: todos os testes passaram');
})().catch((e) => { console.error(e); process.exit(1); });
