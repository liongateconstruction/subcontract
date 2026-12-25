// LIONGATE: посредник для цен Казахстанской биржи. Нужен, если kase.kz или Freedom не пускают серверы Cloudflare.
// Отдаёт только дневные цены перечисленных бумаг, ключей в файле нет.
export const config = { runtime: 'edge', regions: ['fra1'] };

const SYM = /^(HSBK|KZAP|KMGZ|KZTK|KZTKp|CCBN|CCBNp|KCEL|KEGC|KZTO|AIRA|KSPI|ASBN|BAST|RAHT|IFDR|KMGD|KASE|BSUL|KZIK|KAZT|AMGZp|MMGZp|MMGZ|AKZM|UTMKp|SHUP|RGBR|KZAZ|AMGZ|UTMK)$/;
const J = (o, st) => new Response(JSON.stringify(o), { status: st || 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const dm = (d) => String(d.getUTCDate()).padStart(2, '0') + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.' + d.getUTCFullYear();

export default async function handler(req) {
  const u = new URL(req.url), sym = u.searchParams.get('sym') || '', tn = u.searchParams.get('src') === 'tn';
  if (!SYM.test(sym)) return J({ error: 'неизвестная бумага' }, 400);
  if (u.searchParams.get('src') === 'card') { // страница эмитента: показатели за последний квартал
    try { const r = await fetch('https://kase.kz/ru/listing/issuers/' + sym, { signal: AbortSignal.timeout(9000), headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', Accept: 'text/html,*/*', 'Accept-Language': 'ru-RU,ru;q=0.9' } });
      return new Response(r.ok ? await r.text() : 'отказ ' + r.status, { status: r.ok ? 200 : 502, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': r.ok ? 'public, s-maxage=21600' : 'no-store' } }); } catch (e) { return new Response('нет связи', { status: 502 }); }
  }
  const y = Math.min(11, Math.max(1, +u.searchParams.get('y') || 5.3)), now = Date.now(), from = now - y * 365.25 * 864e5;
  const q = { cmd: 'getHloc', params: { id: sym.toUpperCase() + '.KZ', count: -1, timeframe: 1440, date_from: dm(new Date(from)), date_to: dm(new Date(now + 864e5)), intervalMode: 'OpenRay' } };
  const url = tn ? 'https://tradernet.com/api/?q=' + encodeURIComponent(JSON.stringify(q))
    : 'https://kase.kz/tv-charts/securities/history?symbol=ALL%3A' + sym + '&resolution=D&from=' + Math.floor(from / 1000) + '&to=' + Math.floor(now / 1000) + '&countback=' + Math.round(y * 262);
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(9000), headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', Accept: 'application/json,text/plain,*/*', 'Accept-Language': 'ru-RU,ru;q=0.9' } });
    const t = await r.text(); let j;
    try { j = JSON.parse(t); } catch (e) { return J({ error: 'отказ ' + r.status }); }
    return new Response(JSON.stringify(j), { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, s-maxage=1800' } });
  } catch (e) { return J({ error: 'нет связи: ' + String((e && e.message) || e).slice(0, 80) }); }
}
