// ======================================================================
//  LIONGATE 3.7 — торговля на 1–6 месяцев: индикаторы, стратегии, проверка на истории.
//  Один и тот же код работает на сервере (сигналы каждый день) и в телефоне (проверка на истории).
//  Только закрытия дня (без внутридневных максимумов/минимумов): стоп проверяется по закрытию.
// ======================================================================
export var TR_UNIVERSE = ['AAPL','MSFT','NVDA','AMZN','GOOGL','META','TSLA','AVGO','JPM','V','MA','UNH','LLY','JNJ','XOM','CVX','PG','HD','COST','WMT','KO','PEP','MRK','ABBV','ORCL','CRM','ADBE','AMD','NFLX','CSCO','QCOM','TXN','AMAT','LRCX','KLAC','MU','NOW','INTU','IBM','ACN','TMO','DHR','ABT','ISRG','SYK','BSX','AMGN','GILD','VRTX','REGN','CAT','DE','HON','GE','ETN','LMT','RTX','UNP','NKE','SBUX','MCD','LOW','TJX','BKNG','UBER','PANW','CRWD','ANET','SNPS','CDNS','FTNT','PLTR','MELI','GS','MS','BAC','WFC','SCHW','BLK','SPGI','MCO','AXP','PGR','CB','LIN','SHW','NEE','AMT','PLD','EQIX','CMG','ORLY','AZO','ROST','DECK','TT','PH','CTAS','MSI','APH','KKR','VRT','AXON','FICO','HWM','CEG','GWW','URI','ODFL','CPRT','TSM','ASML','SAP','ARM','INFY','SONY','TM','BABA','PDD','JD','SE','CPNG','MUFG','HDB','HSBC','SAN','NU','KSPI','NVO','AZN','NVS','SHEL','TTE','UL','BHP','RIO','SHOP','TD','GLD','TLT','IEF','XLU','XLP','SH'];
// 4.1: зарубежные компании на биржах США (ADR), защитные фонды, Корея
export var TR_ADR = {'TSM':'TW','ASML':'NL','SAP':'DE','ARM':'GB','INFY':'IN','SONY':'JP','TM':'JP','BABA':'CN','PDD':'CN','JD':'CN','SE':'SG','CPNG':'KR','MUFG':'JP','HDB':'IN','HSBC':'GB','SAN':'ES','NU':'BR','KSPI':'KZ','NVO':'DK','AZN':'GB','NVS':'CH','SHEL':'GB','TTE':'FR','UL':'GB','BHP':'AU','RIO':'GB','SHOP':'CA','TD':'CA'};
export var TR_DEF = ['GLD','TLT','IEF','XLU','XLP','SH'];
export function trIsDef(sym) { return TR_DEF.indexOf(sym) >= 0; }
export function trCountry(sym) { return /^\d{6}$/.test(sym) ? 'KR' : (TR_ADR[sym] || 'US'); }
export var TR_CTRY_MAX = 2;
export var TR_KR = ['005930','000660','373220','207940','005380','000270','068270','005490','035420','035720','051910','006400','105560','055550','086790','316140','012330','028260','066570','096770','017670','030200','033780','015760','329180','012450','010140','034020','259960','352820','032830','000810','086280','090430','042700','196170','247540','086520','003490','009150','018260','036570','323410','042660','009540','010130','097950','271560','003230','267260','010120','064350','047810','079550','000100','021240','277810','058470','214150','278470'];
export var TR_KR_MARKET = '069500';
export var TR_MARKET = 'SPY';
export var TR_SECTOR = {'AAPL':'Технологии','MSFT':'Технологии','NVDA':'Технологии','AVGO':'Технологии','ORCL':'Технологии','CRM':'Технологии','ADBE':'Технологии','AMD':'Технологии','CSCO':'Технологии','QCOM':'Технологии','TXN':'Технологии','AMAT':'Технологии','LRCX':'Технологии','KLAC':'Технологии','MU':'Технологии','NOW':'Технологии','INTU':'Технологии','IBM':'Технологии','ACN':'Технологии','PANW':'Технологии','CRWD':'Технологии','ANET':'Технологии','SNPS':'Технологии','CDNS':'Технологии','FTNT':'Технологии','PLTR':'Технологии','MSI':'Технологии','APH':'Технологии','FICO':'Технологии','GOOGL':'Связь и интернет','META':'Связь и интернет','NFLX':'Связь и интернет','AMZN':'Потребительский','TSLA':'Потребительский','HD':'Потребительский','NKE':'Потребительский','SBUX':'Потребительский','MCD':'Потребительский','LOW':'Потребительский','TJX':'Потребительский','BKNG':'Потребительский','UBER':'Потребительский','MELI':'Потребительский','CMG':'Потребительский','ORLY':'Потребительский','AZO':'Потребительский','ROST':'Потребительский','DECK':'Потребительский','PG':'Повседневные товары','COST':'Повседневные товары','WMT':'Повседневные товары','KO':'Повседневные товары','PEP':'Повседневные товары','JPM':'Финансы','V':'Финансы','MA':'Финансы','GS':'Финансы','MS':'Финансы','BAC':'Финансы','WFC':'Финансы','SCHW':'Финансы','BLK':'Финансы','SPGI':'Финансы','MCO':'Финансы','AXP':'Финансы','PGR':'Финансы','CB':'Финансы','KKR':'Финансы','UNH':'Здравоохранение','LLY':'Здравоохранение','JNJ':'Здравоохранение','MRK':'Здравоохранение','ABBV':'Здравоохранение','TMO':'Здравоохранение','DHR':'Здравоохранение','ABT':'Здравоохранение','ISRG':'Здравоохранение','SYK':'Здравоохранение','BSX':'Здравоохранение','AMGN':'Здравоохранение','GILD':'Здравоохранение','VRTX':'Здравоохранение','REGN':'Здравоохранение','XOM':'Энергетика','CVX':'Энергетика','CAT':'Промышленность','DE':'Промышленность','HON':'Промышленность','GE':'Промышленность','ETN':'Промышленность','LMT':'Промышленность','RTX':'Промышленность','UNP':'Промышленность','TT':'Промышленность','PH':'Промышленность','CTAS':'Промышленность','VRT':'Промышленность','AXON':'Промышленность','HWM':'Промышленность','GWW':'Промышленность','URI':'Промышленность','ODFL':'Промышленность','CPRT':'Промышленность','LIN':'Материалы','SHW':'Материалы','NEE':'Коммунальные','CEG':'Коммунальные','AMT':'Недвижимость','PLD':'Недвижимость','EQIX':'Недвижимость','TSM':'Технологии','ASML':'Технологии','SAP':'Технологии','ARM':'Технологии','INFY':'Технологии','SONY':'Потребительский','TM':'Потребительский','BABA':'Потребительский','PDD':'Потребительский','JD':'Потребительский','SE':'Потребительский','CPNG':'Потребительский','MUFG':'Финансы','HDB':'Финансы','HSBC':'Финансы','SAN':'Финансы','NU':'Финансы','KSPI':'Финансы','NVO':'Здравоохранение','AZN':'Здравоохранение','NVS':'Здравоохранение','SHEL':'Энергетика','TTE':'Энергетика','UL':'Повседневные товары','BHP':'Материалы','RIO':'Материалы','SHOP':'Технологии','TD':'Финансы','GLD':'Защитные активы','TLT':'Защитные активы','IEF':'Защитные активы','XLU':'Защитные активы','XLP':'Защитные активы','SH':'Защитные активы','005930':'Технологии','000660':'Технологии','373220':'Промышленность','207940':'Здравоохранение','005380':'Потребительский','000270':'Потребительский','068270':'Здравоохранение','005490':'Материалы','035420':'Связь и интернет','035720':'Связь и интернет','051910':'Материалы','006400':'Промышленность','105560':'Финансы','055550':'Финансы','086790':'Финансы','316140':'Финансы','012330':'Потребительский','028260':'Промышленность','066570':'Потребительский','096770':'Энергетика','017670':'Связь и интернет','030200':'Связь и интернет','033780':'Повседневные товары','015760':'Коммунальные','329180':'Промышленность','012450':'Промышленность','010140':'Промышленность','034020':'Промышленность','259960':'Связь и интернет','352820':'Связь и интернет','032830':'Финансы','000810':'Финансы','086280':'Промышленность','090430':'Повседневные товары','042700':'Технологии','196170':'Здравоохранение','247540':'Промышленность','086520':'Промышленность','003490':'Промышленность','009150':'Технологии','018260':'Технологии','036570':'Связь и интернет','323410':'Финансы','042660':'Промышленность','009540':'Промышленность','010130':'Материалы','097950':'Повседневные товары','271560':'Повседневные товары','003230':'Повседневные товары','267260':'Промышленность','010120':'Промышленность','064350':'Промышленность','047810':'Промышленность','079550':'Промышленность','000100':'Здравоохранение','021240':'Потребительский','277810':'Технологии','058470':'Технологии','214150':'Здравоохранение','278470':'Повседневные товары'};
export function trSec(sym) { return TR_SECTOR[sym] || 'Другое'; }
export var TR_SEC_MAX = 2;


// ---------- стратегии: немного параметров, чтобы не «подгонять» под историю ----------
export var TR_STRATS = [
  // откаты
  { id: 'pb20', fam: 'Откаты', kind: 'pullback', ma: 20, name: 'Неглубокий откат к 20-дневной', band: 0.02, trail: 4.5, hold: 126, desc: 'Сильная растущая акция коротко откатилась к 20-дневной средней и развернулась вверх. Сделки чаще, стоп ближе.' },
  { id: 'pb3', fam: 'Откаты', kind: 'pullback', ma: 50, name: 'Откат к 50-дневной', band: 0.03, trail: 5.0, hold: 126, desc: 'Растущая акция откатилась к 50-дневной средней (там её часто покупают фонды) и два дня подряд закрылась выше.' },
  { id: 'pb5', fam: 'Откаты', kind: 'pullback', ma: 50, name: 'Глубокий откат', band: 0.05, trail: 6.5, hold: 126, desc: 'То же, но допускается более глубокий откат и более свободный стоп — меньше ложных выбиваний.' },
  { id: 'pb5w', fam: 'Откаты', kind: 'pullback', ma: 50, name: 'Глубокий откат, держать тренд', band: 0.05, exit: 'ma50', hold: 252, desc: 'Вход как у глубокого отката, но выход не по подтянутому стопу, а когда цена закрылась ниже 50-дневной средней: держим, пока тренд жив.' },
  // только лидеры
  { id: 'pb20L', fam: 'Лидеры', kind: 'pullback', ma: 20, name: 'Лидер: откат к 20-дневной', band: 0.02, rsTop: 0.3, exit: 'ma50', hold: 252, desc: 'Только 30% самых сильных акций за полгода: покупка на коротком откате, выход ниже 50-дневной.' },
  { id: 'pb3L', fam: 'Лидеры', kind: 'pullback', ma: 50, name: 'Лидер: откат к 50-дневной', band: 0.03, rsTop: 0.3, exit: 'ma50', hold: 252, desc: 'Только лидеры роста: покупка на откате к 50-дневной, держим, пока цена выше 50-дневной.' },
  { id: 'revL', fam: 'Лидеры', kind: 'reversal', name: 'Лидер: разворот после падения', rsTop: 0.3, trail: 5.0, hold: 63, desc: 'Разворот после 3 дней резкого падения — только у лидеров роста.' },
  // развороты
  { id: 'rev', fam: 'Развороты', kind: 'reversal', name: 'Разворот после перепроданности', trail: 4.0, hold: 42, desc: 'В растущем тренде акция 3+ дня резко падала, затем закрылась выше — покупка на развороте. Сделки короче: обычно 1–6 недель.' },
  // пробои
  { id: 'bo50', fam: 'Пробои', kind: 'breakout', look: 50, name: 'Пробой максимума 50 дней', trail: 5.0, hold: 126, desc: 'Покупка, когда растущая акция закрылась выше максимума за 50 дней.' },
  { id: 'bo100', fam: 'Пробои', kind: 'breakout', look: 100, name: 'Пробой максимума 100 дней', trail: 6.5, hold: 126, desc: 'Покупка на пробое максимума за 100 дней — реже, но сильнее движения.' },
  { id: 'bo50L', fam: 'Пробои', kind: 'breakout', look: 50, name: 'Лидер: пробой, держать тренд', rsTop: 0.3, exit: 'ma50', hold: 252, desc: 'Пробой максимума 50 дней только у лидеров роста; держим, пока цена выше 50-дневной.' },
  // ротация лидеров
  { id: 'mom8', fam: 'Ротация лидеров', kind: 'momentum', name: 'Ротация: 8 лидеров', top: 8, keep: 16, look: 126, hold: 252, desc: 'Раз в месяц держим 8 самых сильных за полгода акций в растущем тренде; выпавших из топ-16 продаём.' },
  { id: 'mom12', fam: 'Ротация лидеров', kind: 'momentum', name: 'Ротация: 12 лидеров', top: 12, keep: 24, look: 126, hold: 252, desc: 'То же на 12 акций — ровнее, меньше просадка.' }
];
export function trStrat(id) { for (var i = 0; i < TR_STRATS.length; i++) if (TR_STRATS[i].id === id) return TR_STRATS[i]; return null; }

// ---------- индикаторы ----------
export function trSma(c, n) { var o = new Array(c.length).fill(null), s = 0, k = 0, q = [];
  for (var i = 0; i < c.length; i++) { var v = c[i]; if (v == null) { s = 0; k = 0; q = []; continue; } q.push(v); s += v; k++; if (k > n) { s -= q.shift(); k--; } if (k === n) o[i] = s / n; } return o; }
// средний дневной ход цены за 20 дней (замена ATR, когда есть только закрытия)
export function trMove(c, n) { n = n || 20; var o = new Array(c.length).fill(null), q = [], s = 0;
  for (var i = 1; i < c.length; i++) { if (c[i] == null || c[i - 1] == null) { q = []; s = 0; continue; } var d = Math.abs(c[i] - c[i - 1]); q.push(d); s += d; if (q.length > n) s -= q.shift(); if (q.length === n) o[i] = s / n; } return o; }
export function trPrep(c) {
  var s20 = trSma(c, 20), s50 = trSma(c, 50), s200 = trSma(c, 200), mv = trMove(c, 20), hi50 = new Array(c.length).fill(null), hi100 = new Array(c.length).fill(null), lo10 = new Array(c.length).fill(null), r126 = new Array(c.length).fill(null);
  for (var i = 0; i < c.length; i++) {
    if (i >= 50) { var m = -1e18, ok = true; for (var j = i - 50; j < i; j++) { if (c[j] == null) { ok = false; break; } if (c[j] > m) m = c[j]; } if (ok) hi50[i] = m; }
    if (i >= 100) { var m2 = -1e18, ok2 = true; for (var j2 = i - 100; j2 < i; j2++) { if (c[j2] == null) { ok2 = false; break; } if (c[j2] > m2) m2 = c[j2]; } if (ok2) hi100[i] = m2; }
    if (i >= 9) { var l = 1e18, ok3 = true; for (var j3 = i - 9; j3 <= i; j3++) { if (c[j3] == null) { ok3 = false; break; } if (c[j3] < l) l = c[j3]; } if (ok3) lo10[i] = l; }
    if (i >= 126 && c[i] != null && c[i - 126] != null && c[i - 126] > 0) r126[i] = c[i] / c[i - 126] - 1;
  }
  return { c: c, s20: s20, s50: s50, s200: s200, mv: mv, hi50: hi50, hi100: hi100, lo10: lo10, r126: r126 };
}
// растущий тренд: цена выше 200-дневной, 50-дневная выше 200-дневной, 200-дневная растёт месяц
export function trTrend(P, i) { var c = P.c[i]; return c != null && P.s200[i] != null && P.s50[i] != null && i >= 20 && P.s200[i - 20] != null && c > P.s200[i] && P.s50[i] > P.s200[i] && P.s200[i] > P.s200[i - 20]; }
export function trMarketOk(M, i) { return M && M.c[i] != null && M.s200[i] != null && M.c[i] > M.s200[i]; }

// сигнал на входе по закрытию дня i (вход — по закрытию следующего дня); null — сигнала нет
export function trRsThr(U, i, top) { var a = []; for (var k = 0; k < U.t.length; k++) { var r = U.t[k].P.r126[i]; if (r != null) a.push(r); } if (a.length < 10) return null; a.sort(function (x, y) { return y - x; }); return a[Math.max(0, Math.floor(a.length * top) - 1)]; }
export function trEntry(S, P, i, ctx) {
  var c = P.c[i], v = P.mv[i]; if (c == null || v == null || !trTrend(P, i)) return null;
  if (S.rsTop) { var th = ctx && ctx.rsThr; if (th == null || !(P.r126[i] >= th)) return null; }
  var stop = null, why = [];
  if (S.kind === 'pullback') {
    var MA = S.ma === 20 ? P.s20 : P.s50; if (!MA || MA[i] == null) return null;
    if (S.ma === 20 && !(P.s20[i] > P.s50[i])) return null; // неглубокий откат — только в сильном тренде
    var touch = false; for (var j = Math.max(0, i - 5); j < i; j++) if (P.c[j] != null && MA[j] != null && P.c[j] <= MA[j] * (1 + S.band)) touch = true;
    if (!touch || !(c > MA[i]) || !(P.c[i - 1] != null && c > P.c[i - 1]) || !(P.c[i - 2] != null && c > P.c[i - 2])) return null;
    stop = Math.min((P.lo10[i] || c) - 0.5 * v, c - 1.5 * v); why.push('акция в растущем тренде', 'цена откатилась к ' + (S.ma === 20 ? '20' : '50') + '-дневной средней', 'два дня подряд закрытие выше — разворот вверх');
  } else if (S.kind === 'reversal') {
    if (P.c[i - 4] == null) return null;
    var dn = P.c[i - 1] < P.c[i - 2] && P.c[i - 2] < P.c[i - 3] && P.c[i - 3] < P.c[i - 4], drop = P.c[i - 4] - P.c[i - 1];
    if (!dn || !(drop >= 2.5 * v) || !(c > P.c[i - 1] + 0.3 * v)) return null;
    var lo = Math.min(P.c[i - 1], P.c[i - 2]); stop = Math.min(lo - 0.7 * v, c - 1.5 * v);
    why.push('акция в растущем тренде', '3 дня подряд падение на ' + Math.round(drop / P.c[i - 4] * 100) + '% — перепроданность', 'сегодня закрытие заметно выше — разворот');
  } else if (S.kind === 'breakout') {
    var hh = S.look === 100 ? P.hi100[i] : P.hi50[i]; if (hh == null || !(c > hh)) return null;
    stop = c - 3.5 * v; why.push('акция в растущем тренде', 'закрытие выше максимума за ' + S.look + ' дней');
  } else return null;
  if (S.rsTop) why.push('лидер: среди ' + Math.round(S.rsTop * 100) + '% самых сильных акций за полгода');
  stop = Math.max(stop, c - 5 * v); if (!(stop > 0) || stop >= c) return null;
  return { price: c, stop: stop, risk: (c - stop) / c, move: v, why: why, str: P.r126[i] };
}

// режим падающего рынка: только защитные фонды или акции заметно сильнее рынка за полгода
export function trBearOk(U, t, i) { var x = U.t[t], P = x.P; if (trIsDef(x.sym)) return true; var r = P.r126[i], m = U.m.r126 ? U.m.r126[i] : null; return r != null && m != null && r - m >= 0.10; }
// ---------- проверка на истории ----------
// U = { days:[номер дня], m: prep(SPY), t:[{sym, P}] } — все ряды выровнены по дням рынка
export function trBacktest(U, S, o) {
  o = o || {}; var cost = o.cost != null ? o.cost : 0.0015, risk = o.risk || 0.01, maxPos = o.maxPos || 8, posCap = o.posCap || 0.2;
  var N = U.days.length, start = Math.max(o.start || 0, 220), cash = 10000, pos = [], trades = [], eq = [], pend = [];
  var trailK = S.trail || 0;
  for (var i = start; i < N; i++) {
    // 1) выходы по закрытию дня
    for (var k = pos.length - 1; k >= 0; k--) {
      var p = pos[k], P = U.t[p.t].P, c = P.c[i]; if (c == null) continue;
      if (c > p.hi) p.hi = c; var mv = P.mv[i] || p.mv;
      if (trailK) p.stop = Math.max(p.stop, p.hi - trailK * mv);
      var why = c <= p.stop ? (p.stop > p.entry ? 'trail' : 'stop') : (S.exit === 'ma50' && P.s50[i] != null && c < P.s50[i] * 0.98 && i - p.i0 >= 3 ? 'trend' : (i - p.i0 >= (S.hold || 126) ? 'time' : null));
      if (S.kind === 'momentum' && !why && p.forceExit) why = 'rotate';
      if (why) { var px = c * (1 - cost); cash += p.qty * px; trades.push({ sym: U.t[p.t].sym, d0: U.days[p.i0], d1: U.days[i], entry: p.entry, exit: px, ret: px / p.entry - 1, days: i - p.i0, why: why, bear: !!p.bear }); pos.splice(k, 1); }
    }
    // 2) входы, найденные вчера, — по закрытию сегодня
    var eqNow = cash; for (var q = 0; q < pos.length; q++) { var cc = U.t[pos[q].t].P.c[i]; eqNow += pos[q].qty * (cc != null ? cc : pos[q].last); if (cc != null) pos[q].last = cc; }
    for (var e = 0; e < pend.length && pos.length < maxPos; e++) {
      var sg = pend[e], P2 = U.t[sg.t].P, c2 = P2.c[i]; if (c2 == null) continue;
      if (pos.some(function (x) { return x.t === sg.t; })) continue;
      var sc = trSec(U.t[sg.t].sym); if (o.secMax !== 0 && pos.filter(function (x) { return trSec(U.t[x.t].sym) === sc; }).length >= (o.secMax || TR_SEC_MAX)) continue;
      var cy = trCountry(U.t[sg.t].sym); if (cy !== 'US' && cy !== 'KR' && pos.filter(function (x) { return trCountry(U.t[x.t].sym) === cy; }).length >= TR_CTRY_MAX) continue;
      if (sg.bear && pos.length >= 3) continue;
      var entry = c2 * (1 + cost), dist = sg.dist != null ? sg.dist * c2 : null, stop = dist != null ? c2 - dist : 0;
      var qty = S.kind === 'momentum' ? eqNow / (S.top || 5) / entry : Math.min(risk * (sg.rm || 1) * eqNow / Math.max(dist, c2 * 0.01), posCap * eqNow / entry);
      qty = Math.min(qty, cash / entry); if (!(qty * entry > 50)) continue;
      cash -= qty * entry; pos.push({ t: sg.t, qty: qty, entry: entry, stop: stop, hi: c2, i0: i, mv: P2.mv[i] || 0, last: c2, bear: !!sg.bear });
    }
    pend = [];
    // 3) оценка счёта
    var val = cash; for (var r = 0; r < pos.length; r++) { var c3 = U.t[pos[r].t].P.c[i]; val += pos[r].qty * (c3 != null ? c3 : pos[r].last); }
    eq.push(val);
    // 4) сигналы по закрытию сегодня
    var mOk = trMarketOk(U.m, i);
    if (S.kind === 'momentum') {
      if ((i - start) % 21 === 0) {
        var rank = []; for (var t = 0; t < U.t.length; t++) { var P3 = U.t[t].P; if (trTrend(P3, i) && P3.r126[i] != null) rank.push({ t: t, r: P3.r126[i] }); }
        rank.sort(function (a, b) { return b.r - a.r; });
        var keep = {}; rank.slice(0, S.keep).forEach(function (x) { keep[x.t] = 1; });
        pos.forEach(function (p) { if (!keep[p.t] || !mOk) p.forceExit = true; });
        if (mOk) rank.slice(0, S.top).forEach(function (x) { if (!pos.some(function (p) { return p.t === x.t; })) { var P4 = U.t[x.t].P; pend.push({ t: x.t, dist: P4.mv[i] ? 3 * P4.mv[i] / P4.c[i] : 0.15, str: x.r }); } });
      }
    } else if ((mOk || o.bear) && pos.length < maxPos) {
      var ctxB = { rsThr: S.rsTop ? trRsThr(U, i, S.rsTop) : null };
      for (var t2 = 0; t2 < U.t.length; t2++) { if (pos.some(function (p) { return p.t === t2; })) continue; if (!mOk && !trBearOk(U, t2, i)) continue; if (mOk && o.noDef && trIsDef(U.t[t2].sym)) continue;
        var en = trEntry(S, U.t[t2].P, i, ctxB); if (en) pend.push({ t: t2, dist: (en.price - en.stop) / en.price, str: en.str || 0, bear: !mOk, rm: mOk ? 1 : 0.5 }); }
      pend.sort(function (a, b) { return b.str - a.str; });
    }
  }
  return { eq: eq, start: start, trades: trades, open: pos.length };
}
export function trStats(eq, trades, a, b, days) {
  a = a || 0; b = b == null ? eq.length - 1 : b; if (b - a < 20) return null;
  var e0 = eq[a], e1 = eq[b], yrs = (b - a) / 252, cagr = Math.pow(e1 / e0, 1 / yrs) - 1, peak = e0, dd = 0;
  for (var i = a; i <= b; i++) { if (eq[i] > peak) peak = eq[i]; var d = 1 - eq[i] / peak; if (d > dd) dd = d; }
  var rets = []; for (var j = a + 1; j <= b; j++) rets.push(eq[j] / eq[j - 1] - 1);
  var mu = rets.reduce(function (s, x) { return s + x; }, 0) / rets.length, sd = Math.sqrt(rets.reduce(function (s, x) { return s + (x - mu) * (x - mu); }, 0) / rets.length);
  var T = (trades || []).filter(function (t) { return !days || (t.d0 >= days[a] && t.d0 <= days[b]); });
  var w = T.filter(function (t) { return t.ret > 0; }), l = T.filter(function (t) { return t.ret <= 0; });
  var gw = w.reduce(function (s, t) { return s + t.ret; }, 0), gl = -l.reduce(function (s, t) { return s + t.ret; }, 0);
  return { cagr: cagr, dd: dd, mar: cagr / Math.max(dd, 0.05), sharpe: sd > 0 ? mu / sd * Math.sqrt(252) : 0, total: e1 / e0 - 1, yrs: yrs,
    n: T.length, win: T.length ? w.length / T.length : null, avgW: w.length ? gw / w.length : null, avgL: l.length ? -gl / l.length : null,
    pf: gl > 0 ? gw / gl : null, hold: T.length ? T.reduce(function (s, t) { return s + t.days; }, 0) / T.length : null };
}
// 4.4: испорченный ряд цен (скачок в разы и сразу обратно, как у PARA в данных FMP) — такие бумаги не торгуем
export function trBadSeries(c) { for (var i = 1; i < c.length - 1; i++) { var a = c[i - 1], b = c[i], d = c[i + 1]; if (a == null || b == null || d == null || a <= 0 || b <= 0) continue; if (b > 1e6) return true; var r1 = b / a, r2 = d / b; if ((r1 > 3 && r2 < 0.4) || (r1 < 0.34 && r2 > 2.5)) return true; } return false; }
// выравнивание рядов: R = { SYM: [[день, закрытие], ...] }
export function trAlign(R, mkt) {
  mkt = mkt || TR_MARKET; var M = R[mkt]; if (!M || M.length < 260) return null;
  var days = M.map(function (x) { return x[0]; }), idx = {}; days.forEach(function (d, i) { idx[d] = i; });
  var mk = function (arr) { var c = new Array(days.length).fill(null); (arr || []).forEach(function (x) { var i = idx[x[0]]; if (i != null) c[i] = x[1]; }); return c; };
  var t = []; Object.keys(R).forEach(function (s) { if (s === mkt || s.charAt(0) === '^') return; var c = mk(R[s]); if (trBadSeries(c)) return; if (c.filter(function (x) { return x != null; }).length >= 260) t.push({ sym: s, P: trPrep(c) }); });
  return { days: days, m: trPrep(mk(M)), t: t };
}
// подбор: первые 60% истории — «обучение», последние 40% — честная проверка
export function trSelect(U, o2) { o2 = o2 || {};
  var N = U.days.length, split = Math.floor(220 + (N - 220) * 0.6), out = [];
  var mc = U.m.c, spy = []; var s0 = 220; for (var i = s0; i < N; i++) spy.push(mc[i] != null ? mc[i] : spy[spy.length - 1]);
  var base = { all: trStats(spy, [], 0, spy.length - 1), train: trStats(spy, [], 0, split - s0), test: trStats(spy, [], split - s0, spy.length - 1) };
  TR_STRATS.forEach(function (S) {
    var bt = trBacktest(U, S, { start: s0 }), sp = split - bt.start, dd = U.days.slice(bt.start);
    out.push({ id: S.id, name: S.name, all: trStats(bt.eq, bt.trades, 0, bt.eq.length - 1, dd), train: trStats(bt.eq, bt.trades, 0, sp, dd), test: trStats(bt.eq, bt.trades, sp, bt.eq.length - 1, dd),
      curve: bt.eq.filter(function (_, k) { return k % 5 === 0; }).map(function (x) { return Math.round(x); }), trades: bt.trades.slice(-30) });
  });
  var ok = out.filter(function (r) { return r.test && r.test.n >= 8 && r.train && r.train.n >= 8; });
  ok.sort(function (a, b) { return (b.test.mar + 0.5 * b.train.mar) - (a.test.mar + 0.5 * a.train.mar); });
  var best = ok[0] || null, bear = null;
  if (best && !o2.noBear) { var Sb = trStrat(best.id), b2 = trBacktest(U, Sb, { start: s0, bear: true }), sp2 = split - b2.start, dd2 = U.days.slice(b2.start);
    var bt2 = trStats(b2.eq, b2.trades, sp2, b2.eq.length - 1, dd2), tr2 = trStats(b2.eq, b2.trades, 0, sp2, dd2), a2 = trStats(b2.eq, b2.trades, 0, b2.eq.length - 1, dd2);
    bear = { id: best.id, all: a2, train: tr2, test: bt2, better: !!(bt2 && best.test && bt2.mar >= best.test.mar && bt2.dd <= best.test.dd + 0.02), n: b2.trades.filter(function (t) { return t.bear; }).length }; }
  return { bear: bear, at: Date.now(), from: U.days[s0], to: U.days[N - 1], split: U.days[split], n: U.t.length, base: base,
    spyCurve: spy.filter(function (_, k) { return k % 5 === 0; }).map(function (x) { return Math.round(x / spy[0] * 10000); }),
    res: out, best: best ? best.id : null, beats: trBoth(best, base) };
}
// ---------- сигналы на последний день ----------
export function trSignalsNow(U, S, o) {
  var i = U.days.length - 1, mOk = !!(o && o.peek) || trMarketOk(U.m, i), out = [];
  if (S.kind === 'momentum') {
    var rank = []; U.t.forEach(function (x) { if (trTrend(x.P, i) && x.P.r126[i] != null) rank.push({ x: x, r: x.P.r126[i] }); });
    rank.sort(function (a, b) { return b.r - a.r; });
    rank.slice(0, S.top).forEach(function (q, k) { var P = q.x.P, c = P.c[i], v = P.mv[i] || c * 0.02; out.push({ sym: q.x.sym, sec: trSec(q.x.sym), price: c, stop: c - 3 * v, risk: 3 * v / c, rank: k + 1, str: q.r, why: ['в растущем тренде', 'рост за полгода ' + Math.round(q.r * 100) + '% — место ' + (k + 1) + ' среди ' + U.t.length + ' акций'], chart: trChart(P, i) }); });
    return { day: U.days[i], market: mOk, list: mOk ? out : [], keep: rank.slice(0, S.keep).map(function (q) { return q.x.sym; }) };
  }
  var bear = !mOk && !!(o && o.bear), skipped = 0;
  var ctxN = { rsThr: S.rsTop ? trRsThr(U, i, S.rsTop) : null };
  U.t.forEach(function (x, k) { var en = trEntry(S, x.P, i, ctxN); if (!en) return; if (!mOk && !(bear && trBearOk(U, k, i))) { skipped++; return; }
    var w = en.why.slice(); if (!mOk) w.push(trIsDef(x.sym) ? 'защитный актив — часто растёт, когда акции падают' : 'акция сильнее рынка за полгода на ' + Math.round((x.P.r126[i] - U.m.r126[i]) * 100) + '%');
    out.push({ sym: x.sym, sec: trSec(x.sym), cy: trCountry(x.sym), def: trIsDef(x.sym), bear: !mOk, rm: mOk ? 1 : 0.5, price: en.price, stop: en.stop, risk: en.risk, str: en.str, why: w, chart: trChart(x.P, i) }); });
  out.sort(function (a, b) { return (b.str || 0) - (a.str || 0); });
  var cnt = {}, cc = {}; out = out.filter(function (x) { cnt[x.sec] = (cnt[x.sec] || 0) + 1; if (x.cy !== 'US' && x.cy !== 'KR') { cc[x.cy] = (cc[x.cy] || 0) + 1; if (cc[x.cy] > TR_CTRY_MAX) return false; } return cnt[x.sec] <= TR_SEC_MAX; });
  return { day: U.days[i], market: mOk, bear: bear, list: (mOk || bear) ? out.slice(0, bear ? 3 : 8) : [], skipped: skipped };
}
export function trChart(P, i) { var a = Math.max(0, i - 119), r = function (x) { return x == null ? null : Math.round(x * 100) / 100; };
  return { c: P.c.slice(a, i + 1).map(r), s50: P.s50.slice(a, i + 1).map(r), s200: P.s200.slice(a, i + 1).map(r) }; }
// сопровождение открытой позиции: подтягивание стопа и сигнал выхода
export function trManage(pos, P, i, S, mOkKeepSyms) {
  var c = P.c[i]; if (c == null) return pos; var v = P.mv[i] || pos.move || c * 0.02;
  if (c > (pos.hi || 0)) pos.hi = c; var k = S && S.trail ? S.trail : 0;
  if (k) { var ns = pos.hi - k * v; if (ns > pos.stop) { pos.stop = ns; pos.moved = true; } }
  pos.last = c; pos.days = (pos.days || 0) + 1;
  pos.exit = c <= pos.stop ? (pos.stop > pos.entry ? 'trail' : 'stop') : (S && S.exit === 'ma50' && P.s50 && P.s50[i] != null && c < P.s50[i] * 0.98 && pos.days >= 3 ? 'trend' : (pos.days >= ((S && S.hold) || 126) ? 'time' : (mOkKeepSyms && mOkKeepSyms.indexOf(pos.sym) < 0 ? 'rotate' : null)));
  return pos;
}

// ---------- IPO: первый откат после размещения (своя история короче года — без 200-дневной) ----------
export function trIpoSetup(c, ipoDays) {
  var n = c.length, i = n - 1; if (n < 20) return { ok: false, why: 'меньше 20 торговых дней после IPO — ждём, пока цена «успокоится»' };
  if (ipoDays != null && ipoDays >= 150 && ipoDays <= 200) return { ok: false, why: 'окно разблокировки акций инсайдеров (~180 дней после IPO) — не покупаем' };
  var mv = trMove(c, Math.min(20, n - 2)), v = mv[i] || c[i] * 0.03, hh = Math.max.apply(null, c), hiAt = c.lastIndexOf(hh), first = c[0];
  var dd = 1 - c[i] / hh, lo = Math.min.apply(null, c.slice(Math.max(hiAt, i - 10), i + 1));
  if (!(hh > first * 1.05)) return { ok: false, why: 'после IPO цена не показала роста — силы нет' };
  if (c[i] < first) return { ok: false, why: 'цена ниже первого дня торгов — слабость' };
  if (dd < 0.08) return { ok: false, why: 'отката от максимума ещё не было (' + Math.round(dd * 100) + '%) — ждём' };
  if (dd > 0.35) return { ok: false, why: 'откат слишком глубокий (' + Math.round(dd * 100) + '%) — это уже не откат, а падение' };
  if (!(c[i] > c[i - 1] && c[i] > c[i - 2])) return { ok: false, why: 'откат идёт, разворота вверх пока нет' };
  var stop = Math.max(lo - 0.5 * v, c[i] * 0.88); if (stop >= c[i]) return { ok: false, why: 'нет места для стопа' };
  return { ok: true, price: c[i], stop: stop, risk: (c[i] - stop) / c[i], move: v, why: ['после IPO цена выросла на ' + Math.round((hh / first - 1) * 100) + '%', 'откат на ' + Math.round(dd * 100) + '% от максимума', 'два дня подряд закрытие выше — разворот'],
    chart: { c: c.slice(-120).map(function (x) { return Math.round(x * 100) / 100; }), s50: [], s200: [] } };
}

// ---------- 4.5: часы бирж. Сигналы считаем только по ЗАКРЫТОМУ дню (FMP и Naver отдают и текущий, незавершённый) ----------
var US_HOL = '2026-12-25 2027-01-01 2027-01-18 2027-02-15 2027-03-26 2027-05-31 2027-06-18 2027-07-05 2027-09-06 2027-11-25 2027-12-24'.split(' ');
var US_HALF = '2026-12-24 2027-11-26'.split(' ');
var KR_HOL = '2026-12-25 2026-12-31 2027-01-01 2027-03-01 2027-05-05 2027-12-31'.split(' '); // лунные праздники Кореи не учтены
function trIso(day) { return new Date(day * 864e5).toISOString().slice(0, 10); }
function trEtOff(now) { var y = new Date(now).getUTCFullYear(), m = new Date(Date.UTC(y, 2, 1)), n = new Date(Date.UTC(y, 10, 1));
  var a = Date.UTC(y, 2, 1 + (7 - m.getUTCDay()) % 7 + 7, 7), b = Date.UTC(y, 10, 1 + (7 - n.getUTCDay()) % 7, 6); return now >= a && now < b ? -4 : -5; }
export function trUsTradeDay(day) { var w = new Date(day * 864e5).getUTCDay(); return w > 0 && w < 6 && US_HOL.indexOf(trIso(day)) < 0; }
// 4.9.2: ширина коридора цены (≈8 из 10). У спокойных акций нормальный закон занижает разброс — для них коридор шире; проверено на 457 бумагах, половина истории для настройки, половина для проверки
export function trBandK(v) { return v >= 0.016 ? 1.28 : Math.min(1.5, 1.28 + (0.016 - v) / 0.006 * 0.2); }
export function trUsSess(day) { var t = day * 864e5 - trEtOff(day * 864e5 + 15 * 3600e3) * 3600e3; return { op: t + 570 * 6e4, cl: t + trUsClose(day) * 6e4 }; }
function trUsClose(day) { return US_HALF.indexOf(trIso(day)) >= 0 ? 780 : 960; }
// последний календарный день, чьи цены закрытия уже окончательные
export function trDoneDay(mkt, now) { now = now || Date.now(); var t, day, min;
  if (mkt === 'KR') { t = now + 9 * 3600e3; day = Math.floor(t / 864e5); min = (t % 864e5) / 6e4; return min >= 950 ? day : day - 1; }
  t = now + trEtOff(now) * 3600e3; day = Math.floor(t / 864e5); min = (t % 864e5) / 6e4; return min >= trUsClose(day) + 25 ? day : day - 1; }
// когда можно купить — по времени Алматы (UTC+5)
export function trBuyWhen(mkt, now) { now = now || Date.now(); var W = ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу'];
  var hm = function (ms) { return new Date(ms + 5 * 3600e3).toISOString().slice(11, 16); }, today = Math.floor((now + 5 * 3600e3) / 864e5), t, day, op, cl, k;
  for (k = 0; k < 12; k++) {
    if (mkt === 'KR') { day = Math.floor((now + 9 * 3600e3) / 864e5) + k; var w = new Date(day * 864e5).getUTCDay(); if (w === 0 || w === 6 || KR_HOL.indexOf(trIso(day)) >= 0) continue; op = day * 864e5; cl = op + 390 * 6e4; }
    else { day = Math.floor((now + trEtOff(now) * 3600e3) / 864e5) + k; if (!trUsTradeDay(day)) continue; t = day * 864e5 - trEtOff(day * 864e5 + 15 * 3600e3) * 3600e3; op = t + 570 * 6e4; cl = t + trUsClose(day) * 6e4; }
    if (now >= cl) continue; if (now >= op) return { open: true, text: 'сейчас, биржа открыта до ' + hm(cl) + ' по Алматы' };
    var ad = Math.floor((op + 5 * 3600e3) / 864e5), dn = ad === today ? 'сегодня' : ad === today + 1 ? 'завтра' : W[new Date(ad * 864e5).getUTCDay()];
    return { open: false, text: dn + ' с ' + hm(op) + ' до ' + hm(cl) + ' по Алматы' }; }
  return { open: false, text: 'в ближайший торговый день' }; }
// 4.5: обогнала ли стратегия индекс в ОБЕИХ частях истории (по доходу с учётом просадки)
export function trBoth(r, base) { return !!(r && base && r.train && r.test && base.train && base.test && r.train.mar > base.train.mar && r.test.mar > base.test.mar); }
