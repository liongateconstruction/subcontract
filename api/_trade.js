// ======================================================================
//  LIONGATE 3.7 — торговля на 1–6 месяцев: индикаторы, стратегии, проверка на истории.
//  Один и тот же код работает на сервере (сигналы каждый день) и в телефоне (проверка на истории).
//  Только закрытия дня (без внутридневных максимумов/минимумов): стоп проверяется по закрытию.
// ======================================================================
export var TR_UNIVERSE = ['AAPL','MSFT','NVDA','AMZN','GOOGL','META','TSLA','AVGO','JPM','V','MA','UNH','LLY','JNJ','XOM','CVX','PG','HD','COST','WMT','KO','PEP','MRK','ABBV','ORCL','CRM','ADBE','AMD','NFLX','CSCO','QCOM','TXN','AMAT','LRCX','KLAC','MU','NOW','INTU','IBM','ACN','TMO','DHR','ABT','ISRG','SYK','BSX','AMGN','GILD','VRTX','REGN','CAT','DE','HON','GE','ETN','LMT','RTX','UNP','NKE','SBUX','MCD','LOW','TJX','BKNG','UBER','PANW','CRWD','ANET','SNPS','CDNS','FTNT','PLTR','MELI','GS','MS','BAC','WFC','SCHW','BLK','SPGI','MCO','AXP','PGR','CB','LIN','SHW','NEE','AMT','PLD','EQIX','CMG','ORLY','AZO','ROST','DECK','TT','PH','CTAS','MSI','APH','KKR','VRT','AXON','FICO','HWM','CEG','GWW','URI','ODFL','CPRT'];
export var TR_MARKET = 'SPY';
export var TR_SECTOR = {'AAPL':'Технологии','MSFT':'Технологии','NVDA':'Технологии','AVGO':'Технологии','ORCL':'Технологии','CRM':'Технологии','ADBE':'Технологии','AMD':'Технологии','CSCO':'Технологии','QCOM':'Технологии','TXN':'Технологии','AMAT':'Технологии','LRCX':'Технологии','KLAC':'Технологии','MU':'Технологии','NOW':'Технологии','INTU':'Технологии','IBM':'Технологии','ACN':'Технологии','PANW':'Технологии','CRWD':'Технологии','ANET':'Технологии','SNPS':'Технологии','CDNS':'Технологии','FTNT':'Технологии','PLTR':'Технологии','MSI':'Технологии','APH':'Технологии','FICO':'Технологии','GOOGL':'Связь и интернет','META':'Связь и интернет','NFLX':'Связь и интернет','AMZN':'Потребительский','TSLA':'Потребительский','HD':'Потребительский','NKE':'Потребительский','SBUX':'Потребительский','MCD':'Потребительский','LOW':'Потребительский','TJX':'Потребительский','BKNG':'Потребительский','UBER':'Потребительский','MELI':'Потребительский','CMG':'Потребительский','ORLY':'Потребительский','AZO':'Потребительский','ROST':'Потребительский','DECK':'Потребительский','PG':'Повседневные товары','COST':'Повседневные товары','WMT':'Повседневные товары','KO':'Повседневные товары','PEP':'Повседневные товары','JPM':'Финансы','V':'Финансы','MA':'Финансы','GS':'Финансы','MS':'Финансы','BAC':'Финансы','WFC':'Финансы','SCHW':'Финансы','BLK':'Финансы','SPGI':'Финансы','MCO':'Финансы','AXP':'Финансы','PGR':'Финансы','CB':'Финансы','KKR':'Финансы','UNH':'Здравоохранение','LLY':'Здравоохранение','JNJ':'Здравоохранение','MRK':'Здравоохранение','ABBV':'Здравоохранение','TMO':'Здравоохранение','DHR':'Здравоохранение','ABT':'Здравоохранение','ISRG':'Здравоохранение','SYK':'Здравоохранение','BSX':'Здравоохранение','AMGN':'Здравоохранение','GILD':'Здравоохранение','VRTX':'Здравоохранение','REGN':'Здравоохранение','XOM':'Энергетика','CVX':'Энергетика','CAT':'Промышленность','DE':'Промышленность','HON':'Промышленность','GE':'Промышленность','ETN':'Промышленность','LMT':'Промышленность','RTX':'Промышленность','UNP':'Промышленность','TT':'Промышленность','PH':'Промышленность','CTAS':'Промышленность','VRT':'Промышленность','AXON':'Промышленность','HWM':'Промышленность','GWW':'Промышленность','URI':'Промышленность','ODFL':'Промышленность','CPRT':'Промышленность','LIN':'Материалы','SHW':'Материалы','NEE':'Коммунальные','CEG':'Коммунальные','AMT':'Недвижимость','PLD':'Недвижимость','EQIX':'Недвижимость'};
export function trSec(sym) { return TR_SECTOR[sym] || 'Другое'; }
export var TR_SEC_MAX = 2;


// ---------- стратегии: немного параметров, чтобы не «подгонять» под историю ----------
export var TR_STRATS = [
  { id: 'pb3', kind: 'pullback', name: 'Откат в тренде', band: 0.03, trail: 5.0, hold: 126, desc: 'Покупка сильной растущей акции, когда она откатилась к 50-дневной средней и развернулась вверх.' },
  { id: 'pb5', kind: 'pullback', name: 'Откат в тренде (широкий)', band: 0.05, trail: 6.5, hold: 126, desc: 'То же, но допускается более глубокий откат и более свободный стоп.' },
  { id: 'bo50', kind: 'breakout', name: 'Пробой максимума 50 дней', look: 50, trail: 5.0, hold: 126, desc: 'Покупка, когда растущая акция закрылась выше максимума за 50 дней.' },
  { id: 'bo100', kind: 'breakout', name: 'Пробой максимума 100 дней', look: 100, trail: 6.5, hold: 126, desc: 'Покупка на пробое максимума за 100 дней — реже, но сильнее движения.' },
  { id: 'mom5', kind: 'momentum', name: 'Импульс: 5 лидеров', top: 5, keep: 12, look: 126, hold: 126, desc: 'Раз в месяц держим 5 самых сильных за полгода растущих акций; выпавших из топ-12 продаём.' },
  { id: 'mom8', kind: 'momentum', name: 'Импульс: 8 лидеров', top: 8, keep: 16, look: 126, hold: 126, desc: 'То же на 8 акций — ровнее, но медленнее.' }
];
export function trStrat(id) { for (var i = 0; i < TR_STRATS.length; i++) if (TR_STRATS[i].id === id) return TR_STRATS[i]; return null; }

// ---------- индикаторы ----------
export function trSma(c, n) { var o = new Array(c.length).fill(null), s = 0, k = 0, q = [];
  for (var i = 0; i < c.length; i++) { var v = c[i]; if (v == null) { s = 0; k = 0; q = []; continue; } q.push(v); s += v; k++; if (k > n) { s -= q.shift(); k--; } if (k === n) o[i] = s / n; } return o; }
// средний дневной ход цены за 20 дней (замена ATR, когда есть только закрытия)
export function trMove(c, n) { n = n || 20; var o = new Array(c.length).fill(null), q = [], s = 0;
  for (var i = 1; i < c.length; i++) { if (c[i] == null || c[i - 1] == null) { q = []; s = 0; continue; } var d = Math.abs(c[i] - c[i - 1]); q.push(d); s += d; if (q.length > n) s -= q.shift(); if (q.length === n) o[i] = s / n; } return o; }
export function trPrep(c) {
  var s50 = trSma(c, 50), s200 = trSma(c, 200), mv = trMove(c, 20), hi50 = new Array(c.length).fill(null), hi100 = new Array(c.length).fill(null), lo10 = new Array(c.length).fill(null), r126 = new Array(c.length).fill(null);
  for (var i = 0; i < c.length; i++) {
    if (i >= 50) { var m = -1e18, ok = true; for (var j = i - 50; j < i; j++) { if (c[j] == null) { ok = false; break; } if (c[j] > m) m = c[j]; } if (ok) hi50[i] = m; }
    if (i >= 100) { var m2 = -1e18, ok2 = true; for (var j2 = i - 100; j2 < i; j2++) { if (c[j2] == null) { ok2 = false; break; } if (c[j2] > m2) m2 = c[j2]; } if (ok2) hi100[i] = m2; }
    if (i >= 9) { var l = 1e18, ok3 = true; for (var j3 = i - 9; j3 <= i; j3++) { if (c[j3] == null) { ok3 = false; break; } if (c[j3] < l) l = c[j3]; } if (ok3) lo10[i] = l; }
    if (i >= 126 && c[i] != null && c[i - 126] != null && c[i - 126] > 0) r126[i] = c[i] / c[i - 126] - 1;
  }
  return { c: c, s50: s50, s200: s200, mv: mv, hi50: hi50, hi100: hi100, lo10: lo10, r126: r126 };
}
// растущий тренд: цена выше 200-дневной, 50-дневная выше 200-дневной, 200-дневная растёт месяц
export function trTrend(P, i) { var c = P.c[i]; return c != null && P.s200[i] != null && P.s50[i] != null && i >= 20 && P.s200[i - 20] != null && c > P.s200[i] && P.s50[i] > P.s200[i] && P.s200[i] > P.s200[i - 20]; }
export function trMarketOk(M, i) { return M && M.c[i] != null && M.s200[i] != null && M.c[i] > M.s200[i]; }

// сигнал на входе по закрытию дня i (вход — по закрытию следующего дня); null — сигнала нет
export function trEntry(S, P, i) {
  var c = P.c[i], v = P.mv[i]; if (c == null || v == null || !trTrend(P, i)) return null;
  var stop = null, why = [];
  if (S.kind === 'pullback') {
    var touch = false; for (var j = Math.max(0, i - 5); j < i; j++) if (P.c[j] != null && P.s50[j] != null && P.c[j] <= P.s50[j] * (1 + S.band)) touch = true;
    if (!touch || !(c > P.s50[i]) || !(P.c[i - 1] != null && c > P.c[i - 1]) || !(P.c[i - 2] != null && c > P.c[i - 2])) return null;
    stop = Math.min((P.lo10[i] || c) - 0.5 * v, c - 1.5 * v); why.push('акция в растущем тренде', 'цена откатилась к 50-дневной средней', 'два дня подряд закрытие выше — разворот вверх');
  } else if (S.kind === 'breakout') {
    var hh = S.look === 100 ? P.hi100[i] : P.hi50[i]; if (hh == null || !(c > hh)) return null;
    stop = c - 3.5 * v; why.push('акция в растущем тренде', 'закрытие выше максимума за ' + S.look + ' дней');
  } else return null;
  stop = Math.max(stop, c - 5 * v); if (!(stop > 0) || stop >= c) return null;
  return { price: c, stop: stop, risk: (c - stop) / c, move: v, why: why, str: P.r126[i] };
}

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
      var why = c <= p.stop ? (p.stop > p.entry ? 'trail' : 'stop') : (i - p.i0 >= (S.hold || 126) ? 'time' : null);
      if (S.kind === 'momentum' && !why && p.forceExit) why = 'rotate';
      if (why) { var px = c * (1 - cost); cash += p.qty * px; trades.push({ sym: U.t[p.t].sym, d0: U.days[p.i0], d1: U.days[i], entry: p.entry, exit: px, ret: px / p.entry - 1, days: i - p.i0, why: why }); pos.splice(k, 1); }
    }
    // 2) входы, найденные вчера, — по закрытию сегодня
    var eqNow = cash; for (var q = 0; q < pos.length; q++) { var cc = U.t[pos[q].t].P.c[i]; eqNow += pos[q].qty * (cc != null ? cc : pos[q].last); if (cc != null) pos[q].last = cc; }
    for (var e = 0; e < pend.length && pos.length < maxPos; e++) {
      var sg = pend[e], P2 = U.t[sg.t].P, c2 = P2.c[i]; if (c2 == null) continue;
      if (pos.some(function (x) { return x.t === sg.t; })) continue;
      var sc = trSec(U.t[sg.t].sym); if (o.secMax !== 0 && pos.filter(function (x) { return trSec(U.t[x.t].sym) === sc; }).length >= (o.secMax || TR_SEC_MAX)) continue;
      var entry = c2 * (1 + cost), dist = sg.dist != null ? sg.dist * c2 : null, stop = dist != null ? c2 - dist : 0;
      var qty = S.kind === 'momentum' ? eqNow / (S.top || 5) / entry : Math.min(risk * eqNow / Math.max(dist, c2 * 0.01), posCap * eqNow / entry);
      qty = Math.min(qty, cash / entry); if (!(qty * entry > 50)) continue;
      cash -= qty * entry; pos.push({ t: sg.t, qty: qty, entry: entry, stop: stop, hi: c2, i0: i, mv: P2.mv[i] || 0, last: c2 });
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
    } else if (mOk && pos.length < maxPos) {
      for (var t2 = 0; t2 < U.t.length; t2++) { if (pos.some(function (p) { return p.t === t2; })) continue; var en = trEntry(S, U.t[t2].P, i); if (en) pend.push({ t: t2, dist: (en.price - en.stop) / en.price, str: en.str || 0 }); }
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
// выравнивание рядов: R = { SYM: [[день, закрытие], ...] }
export function trAlign(R, mkt) {
  mkt = mkt || TR_MARKET; var M = R[mkt]; if (!M || M.length < 260) return null;
  var days = M.map(function (x) { return x[0]; }), idx = {}; days.forEach(function (d, i) { idx[d] = i; });
  var mk = function (arr) { var c = new Array(days.length).fill(null); (arr || []).forEach(function (x) { var i = idx[x[0]]; if (i != null) c[i] = x[1]; }); return c; };
  var t = []; Object.keys(R).forEach(function (s) { if (s === mkt) return; var c = mk(R[s]); if (c.filter(function (x) { return x != null; }).length >= 260) t.push({ sym: s, P: trPrep(c) }); });
  return { days: days, m: trPrep(mk(M)), t: t };
}
// подбор: первые 60% истории — «обучение», последние 40% — честная проверка
export function trSelect(U) {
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
  var best = ok[0] || null;
  return { at: Date.now(), from: U.days[s0], to: U.days[N - 1], split: U.days[split], n: U.t.length, base: base,
    spyCurve: spy.filter(function (_, k) { return k % 5 === 0; }).map(function (x) { return Math.round(x / spy[0] * 10000); }),
    res: out, best: best ? best.id : null, beats: !!(best && base.test && best.test.mar > base.test.mar) };
}
// ---------- сигналы на последний день ----------
export function trSignalsNow(U, S) {
  var i = U.days.length - 1, mOk = trMarketOk(U.m, i), out = [];
  if (S.kind === 'momentum') {
    var rank = []; U.t.forEach(function (x) { if (trTrend(x.P, i) && x.P.r126[i] != null) rank.push({ x: x, r: x.P.r126[i] }); });
    rank.sort(function (a, b) { return b.r - a.r; });
    rank.slice(0, S.top).forEach(function (q, k) { var P = q.x.P, c = P.c[i], v = P.mv[i] || c * 0.02; out.push({ sym: q.x.sym, sec: trSec(q.x.sym), price: c, stop: c - 3 * v, risk: 3 * v / c, rank: k + 1, str: q.r, why: ['в растущем тренде', 'рост за полгода ' + Math.round(q.r * 100) + '% — место ' + (k + 1) + ' среди ' + U.t.length + ' акций'], chart: trChart(P, i) }); });
    return { day: U.days[i], market: mOk, list: mOk ? out : [], keep: rank.slice(0, S.keep).map(function (q) { return q.x.sym; }) };
  }
  U.t.forEach(function (x) { var en = trEntry(S, x.P, i); if (en) out.push({ sym: x.sym, sec: trSec(x.sym), price: en.price, stop: en.stop, risk: en.risk, str: en.str, why: en.why, chart: trChart(x.P, i) }); });
  out.sort(function (a, b) { return (b.str || 0) - (a.str || 0); });
  var cnt = {}; out = out.filter(function (x) { cnt[x.sec] = (cnt[x.sec] || 0) + 1; return cnt[x.sec] <= TR_SEC_MAX; });
  return { day: U.days[i], market: mOk, list: mOk ? out.slice(0, 8) : [], skipped: mOk ? 0 : out.length };
}
export function trChart(P, i) { var a = Math.max(0, i - 119), r = function (x) { return x == null ? null : Math.round(x * 100) / 100; };
  return { c: P.c.slice(a, i + 1).map(r), s50: P.s50.slice(a, i + 1).map(r), s200: P.s200.slice(a, i + 1).map(r) }; }
// сопровождение открытой позиции: подтягивание стопа и сигнал выхода
export function trManage(pos, P, i, S, mOkKeepSyms) {
  var c = P.c[i]; if (c == null) return pos; var v = P.mv[i] || pos.move || c * 0.02;
  if (c > (pos.hi || 0)) pos.hi = c; var k = S && S.trail ? S.trail : 0;
  if (k) { var ns = pos.hi - k * v; if (ns > pos.stop) { pos.stop = ns; pos.moved = true; } }
  pos.last = c; pos.days = (pos.days || 0) + 1;
  pos.exit = c <= pos.stop ? (pos.stop > pos.entry ? 'trail' : 'stop') : (pos.days >= ((S && S.hold) || 126) ? 'time' : (mOkKeepSyms && mOkKeepSyms.indexOf(pos.sym) < 0 ? 'rotate' : null));
  return pos;
}
