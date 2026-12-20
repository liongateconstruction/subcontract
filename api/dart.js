// LIONGATE: посредник для корейской базы DART (opendart.fss.or.kr).
// DART не принимает запросы с серверов Cloudflare, поэтому воркер ходит сюда, а эта функция — в DART из Сеула.
// Пропускает только нужные методы DART и только с ключом LIONGATE (в файле хранится лишь отпечаток ключа, не сам ключ).
export const config = { runtime: 'edge', regions: ['icn1'] };

const ALLOW = /^(list|company|fnlttSinglAcntAll|fnlttMultiAcnt|stockTotqySttus|alotMatter)\.json$/;
const KEY_SHA256 = '838f909e93628a39ec8929e7d586064659ca1be6e6ebe7c72806fe8e6996c77e';
const J = (o, st) => new Response(JSON.stringify(o), { status: st || 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export default async function handler(req) {
  const u = new URL(req.url);
  const ep = u.searchParams.get('ep') || '';
  if (!ALLOW.test(ep)) return J({ status: 'proxy', message: 'метод не разрешён' }, 400);
  if ((await sha256(u.searchParams.get('crtfc_key') || '')) !== KEY_SHA256) return J({ status: 'proxy', message: 'чужой ключ' }, 403);
  u.searchParams.delete('ep');
  try {
    const r = await fetch('https://opendart.fss.or.kr/api/' + ep + '?' + u.searchParams.toString(), {
      redirect: 'manual',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept': 'application/json,text/plain,*/*', 'Accept-Language': 'ko-KR,ko;q=0.9' },
    });
    if (r.status >= 300 && r.status < 400) return J({ status: 'proxy', message: 'DART перенаправляет и этот сервер: ' + (r.headers.get('location') || '') });
    const t = await r.text();
    return new Response(t, { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  } catch (e) {
    return J({ status: 'proxy', message: 'нет связи с DART: ' + String((e && e.message) || e).slice(0, 150) });
  }
}
