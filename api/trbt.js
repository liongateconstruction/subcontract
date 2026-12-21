// LIONGATE: расчёт подбора торговой стратегии (проверка на истории) — США и Корея.
// Вызывается только сервером LIONGATE (Cloudflare): там мало вычислительного времени, поэтому тяжёлый расчёт — здесь.
// Цены берёт у сервера LIONGATE по одноразовому ключу; своих ключей и паролей в файле нет.
import { TR_MARKET, TR_KR_MARKET, trAlign, trSelect } from './_trade.js';
export const config = { maxDuration: 60 };
const WORKER = 'https://liongate-ai.hegaidima7.workers.dev';

async function call(token, body) {
  const r = await fetch(WORKER + '/api/stock', { method: 'POST', headers: { 'content-type': 'application/json', 'X-LG-BT': token }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.error) throw new Error('сервер LIONGATE: ' + ((j && (j.text || j.error)) || r.status));
  return j;
}

export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (b.base !== WORKER || !/^[0-9a-f-]{36}$/.test(String(b.token || ''))) return res.status(400).json({ error: 'bad request' });
    const mkt = b.mkt === 'KR' ? 'KR' : 'US', MK = mkt === 'KR' ? TR_KR_MARKET : TR_MARKET;
    const uni = (await call(b.token, { action: 'tr_universe', mkt })).syms || [];
    const parts = []; for (let i = 0; i < uni.length; i += 36) parts.push(uni.slice(i, i + 36));
    const R = {}; const got = await Promise.all(parts.map((p) => call(b.token, { action: 'tr_prices', syms: p, mkt })));
    got.forEach((g) => Object.assign(R, g.R || {}));
    if (!R[MK]) return res.status(200).json({ error: mkt === 'KR' ? 'нет истории индекса KOSPI 200 (Naver)' : 'нет истории индекса S&P 500 (SPY) — проверьте ключ FMP' });
    const U = trAlign(R, MK); if (!U) return res.status(200).json({ error: 'слишком короткая история цен' });
    const sel = trSelect(U); sel.res.forEach((r) => { delete r.trades; });
    return res.status(200).json(sel);
  } catch (e) {
    return res.status(200).json({ error: String((e && e.message) || e).slice(0, 200) });
  }
}
