// Worker de BacklogMGR para Cloudflare: proxy de SteamGridDB + sincronización + duraciones de HowLongToBeat + biblioteca de Steam.
//
// Sincronización: guarda un texto CIFRADO por la app (el Worker nunca ve tus juegos) bajo un identificador
// derivado de tu código. Necesita un almacén KV enlazado con el nombre SYNC (ver README).
//
// Solo acepta peticiones de las direcciones de tu app.
const ALLOWED_HOSTS = ['www.steamgriddb.com'];
// Direcciones desde las que se abre la app (solo https://dominio, sin barra final ni ruta)
const ALLOWED_ORIGINS = [
  'https://backlogmgr.github.io'   // la app publicada en GitHub Pages
];
const MAX_BYTES = 8 * 1024 * 1024;   // tamaño máximo de los datos sincronizados

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: cors});
    if (!allowed) return text('forbidden origin: ' + origin, 403, cors);

    if (url.pathname === '/sync' || url.pathname.startsWith('/sync/')) return sync(req, env, url, cors);
    if (url.pathname === '/rec' || url.pathname.startsWith('/rec/')) return rec(req, env, url, cors);
    if (url.pathname === '/hltb') return hltb(url, cors);
    if (url.pathname === '/img') return img(url, cors);
    if (url.pathname === '/steam') return steam(req, url, cors);
    if (url.pathname === '/steamnames') return steamNames(url, cors);
    if (url.pathname === '/steamprice') return steamPrice(url, cors);
    if (url.pathname === '/steamfind') return steamFind(url, cors);
    if (url.pathname === '/steamach') return steamAch(req, url, cors);
    if (url.pathname === '/ra') return retroAch(req, url, cors);
    return proxy(req, url, cors);
  }
};

const text = (msg, status, cors) => new Response(msg, {status, headers: cors});
const json = (obj, cors) => new Response(JSON.stringify(obj), {headers: {...cors, 'Content-Type': 'application/json'}});

// ---------- enlaces cortos de recomendaciones ----------
// POST /rec  (cuerpo: la lista ya empaquetada por la app, solo A-Z a-z 0-9 - _) → {ok, id}   (se guarda 90 días)
// GET  /rec/<id> → el mismo texto
const REC_TTL = 90 * 24 * 3600, REC_MAX = 30 * 1024, REC_CH = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const recId = () => { const a = new Uint8Array(8); crypto.getRandomValues(a); return [...a].map(x => REC_CH[x % REC_CH.length]).join(''); };
async function rec(req, env, url, cors) {
  if (!env.SYNC) return text('KV no enlazado: falta el binding SYNC', 500, cors);
  const parts = url.pathname.split('/').filter(Boolean);      // ['rec', id?]
  if (parts.length === 1) {
    if (req.method !== 'POST') return text('method not allowed', 405, cors);
    const body = await req.text();
    if (body.length < 2 || body.length > REC_MAX || !/^[A-Za-z0-9_-]+$/.test(body)) return text('bad body', 400, cors);
    let id = recId(); if (await env.SYNC.get('r:' + id) !== null) id = recId();
    await env.SYNC.put('r:' + id, body, {expirationTtl: REC_TTL});
    return json({ok: true, id}, cors);
  }
  if (parts.length !== 2 || !/^[A-Za-z0-9]{8}$/.test(parts[1])) return text('bad id', 400, cors);
  if (req.method !== 'GET') return text('method not allowed', 405, cors);
  const v = await env.SYNC.get('r:' + parts[1]);
  if (v === null) return text('not found', 404, cors);
  return new Response(v, {headers: {...cors, 'Content-Type': 'text/plain'}});
}

// ---------- sincronización ----------
// /sync                      → comprobación
// /sync/<id>                 → GET / PUT / DELETE de los datos cifrados
// /sync/<id>/snaps           → GET: fechas de las copias diarias
// /sync/<id>/snap/<AAAAMMDD> → GET / PUT de una copia diaria (caduca a los 14 días)
const SNAP_TTL = 14 * 24 * 3600;

async function sync(req, env, url, cors) {
  if (!env.SYNC) return text('KV no enlazado: falta el binding SYNC', 500, cors);
  const parts = url.pathname.split('/').filter(Boolean);      // ['sync', id, ...]
  if (parts.length === 1) return json({ok: true, kv: true}, cors);
  const id = parts[1];
  if (!/^[0-9a-f]{64}$/.test(id)) return text('bad id', 400, cors);
  const key = 'd:' + id;

  if (parts.length === 2) {
    if (req.method === 'GET') {
      const v = await env.SYNC.get(key);
      if (v === null) return text('not found', 404, cors);
      return new Response(v, {headers: {...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});
    }
    if (req.method === 'PUT') {
      const body = await readBody(req, cors); if (body instanceof Response) return body;
      await env.SYNC.put(key, body);
      return json({ok: true}, cors);
    }
    if (req.method === 'DELETE') {
      await env.SYNC.delete(key);
      const l = await env.SYNC.list({prefix: 's:' + id + ':'});
      for (const k of l.keys) await env.SYNC.delete(k.name);
      return json({ok: true}, cors);
    }
    return text('method not allowed', 405, cors);
  }

  if (parts.length === 3 && parts[2] === 'snaps' && req.method === 'GET') {
    const l = await env.SYNC.list({prefix: 's:' + id + ':'});
    return json({dates: l.keys.map(k => k.name.slice(-8)).sort().reverse()}, cors);
  }

  if (parts.length === 4 && parts[2] === 'snap' && /^\d{8}$/.test(parts[3])) {
    const sk = 's:' + id + ':' + parts[3];
    if (req.method === 'GET') {
      const v = await env.SYNC.get(sk);
      if (v === null) return text('not found', 404, cors);
      return new Response(v, {headers: {...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});
    }
    if (req.method === 'PUT') {
      if (await env.SYNC.get(sk) !== null) return json({ok: true, kept: true}, cors);   // la primera copia del día es la que vale
      const body = await readBody(req, cors); if (body instanceof Response) return body;
      await env.SYNC.put(sk, body, {expirationTtl: SNAP_TTL});
      return json({ok: true}, cors);
    }
    return text('method not allowed', 405, cors);
  }
  return text('not found', 404, cors);
}

async function readBody(req, cors) {
  if ((+req.headers.get('Content-Length') || 0) > MAX_BYTES) return text('too large', 413, cors);
  const body = await req.text();
  if (body.length > MAX_BYTES) return text('too large', 413, cors);
  // Comprobación barata (sin interpretar el JSON entero, para no gastar CPU)
  if (!body.startsWith('{"v":1,"iv":"')) return text('bad body', 400, cors);
  return body;
}

// ---------- portadas de SteamGridDB (reserva) ----------
// /img?u=<https://cdn2.steamgriddb.com/…>  → la imagen. La app solo lo usa cuando su red no consigue cargar el CDN directamente
// (por ejemplo, durante los bloqueos por fútbol de ciertas IPs de Cloudflare en España).
async function img(url, cors) {
  let t;
  try { t = new URL(url.searchParams.get('u')); } catch (_) { return text('bad url', 400, cors); }
  if (t.protocol !== 'https:' || !/(^|\.)steamgriddb\.com$/.test(t.hostname)) return text('forbidden host', 403, cors);
  try {
    const r = await fetch(t.toString(), {headers: {'User-Agent': 'mi-backlog-proxy', 'Accept': 'image/*'}, cf: {cacheEverything: true, cacheTtl: 604800}});
    const ct = r.headers.get('Content-Type') || '';
    if (!r.ok || !ct.startsWith('image/')) return text('upstream ' + r.status, r.ok ? 415 : r.status, cors);
    return new Response(r.body, {headers: {...cors, 'Content-Type': ct, 'Cache-Control': 'public, max-age=604800'}});
  } catch (e) {
    return text('upstream error: ' + e.message, 502, cors);
  }
}

// ---------- biblioteca de Steam (perfil público) ----------
// /steam?u=<id de 17 cifras | nombre de perfil | enlace al perfil>  → {ok, id, games:[{id, name, h}]}  (h = horas jugadas)
// o {ok:false, error:'private' | 'notfound' | 'bad' | 'key' | 'upstream', steps:[…]}  (steps: qué respondió Steam, para diagnosticar)
// Con cabecera «Authorization: Bearer <clave>» usa la API oficial (clave gratuita en steamcommunity.com/dev/apikey), que es lo más fiable.
// Sin clave: lee la lista pública del perfil (XML antiguo de Steam) y, si no responde, la página de juegos del perfil.
// El perfil y los «Detalles del juego» tienen que estar en Público.
const STEAM = 'https://steamcommunity.com';
const decodeEnt = s => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&amp;/g, '&');
const cdata = s => decodeEnt(String(s || '').replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '').trim());
const num = v => { const n = parseFloat(String(v || '0').replace(/,/g, '')); return isFinite(n) && n > 0 ? Math.round(n * 10) / 10 : 0; };
function steamTarget(raw) {
  raw = String(raw || '').trim(); let m;
  if ((m = raw.match(/steamcommunity\.com\/profiles\/(\d{17})/i))) return '/profiles/' + m[1];
  if ((m = raw.match(/steamcommunity\.com\/id\/([A-Za-z0-9_\-]{2,64})/i))) return '/id/' + m[1];
  if (/^\d{17}$/.test(raw)) return '/profiles/' + raw;
  if (/^[A-Za-z0-9_\-]{2,64}$/.test(raw)) return '/id/' + raw;
  return '';
}
function steamFromXml(x) {
  const out = [];
  for (const g of x.match(/<game>[\s\S]*?<\/game>/g) || []) {
    const id = (g.match(/<appID>\s*(\d+)\s*<\/appID>/) || [])[1];
    const name = cdata((g.match(/<name>([\s\S]*?)<\/name>/) || [])[1]);
    if (!id || !name) continue;
    out.push({id: +id, name, h: num((g.match(/<hoursOnRecord>([\s\S]*?)<\/hoursOnRecord>/) || [])[1])});
  }
  return out;
}
function steamFromHtml(h) {   // la página /games/?tab=all lleva la lista en JSON dentro de la propia página
  let list = null, m;
  if ((m = h.match(/data-profile-gameslist="([^"]+)"/))) { try { const j = JSON.parse(decodeEnt(m[1])); list = j.rgGames || j.games || j; } catch (_) {} }
  if (!list && (m = h.match(/rgGames\s*=\s*(\[[\s\S]*?\]);/))) { try { list = JSON.parse(m[1]); } catch (_) {} }
  if (!Array.isArray(list)) return [];
  return list.map(g => ({id: +(g.appid || g.appID) || 0, name: String(g.name || '').trim(), h: num(g.hours_forever != null ? g.hours_forever : g.hours)})).filter(g => g.id && g.name);
}
async function steam(req, url, cors) {
  const t = steamTarget(url.searchParams.get('u'));
  if (!t) return json({ok: false, error: 'bad'}, cors);
  const key = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  const steps = [];
  if (key) {   // con clave de la API oficial de Steam (gratuita): es lo más fiable
    if (!/^[A-Za-z0-9]{32}$/.test(key)) return json({ok: false, error: 'key', steps}, cors);
    const api = async (path, q) => { const r = await fetch('https://api.steampowered.com/' + path + '?' + new URLSearchParams({key, format: 'json', ...q})); steps.push(path.split('/')[1] + ' ' + r.status); if (r.status === 401 || r.status === 403) throw 'key'; return r.ok ? r.json() : null; };
    try {
      let id = (t.match(/\d{17}/) || [''])[0];
      if (!id) {
        const v = await api('ISteamUser/ResolveVanityURL/v1/', {vanityurl: t.split('/')[2]});
        if (!v || !v.response || v.response.success !== 1) return json({ok: false, error: v ? 'notfound' : 'upstream', steps}, cors);
        id = v.response.steamid;
      }
      if (url.searchParams.get('list') === 'wish') {   // lista de deseados (pública): {ok, id, items:[{id, p, t}]}  p = prioridad, t = fecha en que se añadió (s)
        const w = await api('IWishlistService/GetWishlist/v1/', {steamid: id});
        if (!w || !w.response) return json({ok: false, error: 'upstream', steps}, cors);
        const items = Array.isArray(w.response.items) ? w.response.items : [];
        return json({ok: true, id, items: items.filter(x => x && x.appid).map(x => ({id: x.appid, p: +x.priority || 0, t: +x.date_added || 0}))}, cors);
      }
      const o = await api('IPlayerService/GetOwnedGames/v1/', {steamid: id, include_appinfo: '1', include_played_free_games: '1'});
      const list = o && o.response && o.response.games;
      if (!Array.isArray(list)) return json({ok: false, error: o ? 'private' : 'upstream', steps}, cors);
      return json({ok: true, id, games: list.filter(g => g.appid && g.name).map(g => ({id: g.appid, name: String(g.name), h: Math.round((+g.playtime_forever || 0) / 60 * 10) / 10}))}, cors);
    } catch (e) { return json({ok: false, error: e === 'key' ? 'key' : 'upstream', steps}, cors); }
  }
  const H = {'User-Agent': 'Mozilla/5.0 (compatible; mi-backlog-proxy)', 'Accept-Language': 'en'};
  let sawPrivate = false, sawNone = false, id = (t.match(/\d{17}/) || [''])[0], games = [];
  try {
    const r = await fetch(STEAM + t + '/games/?tab=all&xml=1', {headers: {...H, Accept: 'text/xml'}});
    const x = await r.text(); steps.push('xml ' + r.status + ' ' + x.length + 'b');
    id = id || (x.match(/<steamID64>\s*(\d{17})\s*<\/steamID64>/) || [])[1] || '';
    const err = (x.match(/<error>([\s\S]*?)<\/error>/) || [])[1];
    if (err) { if (/private/i.test(err)) sawPrivate = true; else sawNone = true; }
    games = steamFromXml(x);
  } catch (e) { steps.push('xml ' + String(e && e.message || e).slice(0, 40)); }
  if (!games.length && !sawNone) {
    try {
      const r = await fetch(STEAM + t + '/games/?tab=all', {headers: {...H, Accept: 'text/html'}});
      const h = await r.text(); steps.push('html ' + r.status + ' ' + h.length + 'b');
      games = steamFromHtml(h);
      if (!games.length) { if (/profile_private_info|This profile is private/i.test(h)) sawPrivate = true; else if (/The specified profile could not be found/i.test(h)) sawNone = true; }
    } catch (e) { steps.push('html ' + String(e && e.message || e).slice(0, 40)); }
  }
  if (games.length) {
    const seen = new Set(); games = games.filter(g => !seen.has(g.id) && seen.add(g.id));
    return json({ok: true, id, games}, cors);
  }
  return json({ok: false, error: sawNone ? 'notfound' : sawPrivate ? 'private' : 'upstream', steps}, cors);
}

// /steamnames?ids=1,2,3 (hasta 40)  → {ok, apps:[{id, name, type}]}  Nombres y tipo de cada appid, de la tienda pública de Steam. Los que ya no existen no salen.
async function steamNames(url, cors) {
  const ids = [...new Set(String(url.searchParams.get('ids') || '').split(',').filter(x => /^\d{1,10}$/.test(x)))].slice(0, 40);
  const apps = await Promise.all(ids.map(async id => {
    try {
      const r = await fetch('https://store.steampowered.com/api/appdetails?appids=' + id + '&filters=basic&l=english', {headers: {'User-Agent': 'Mozilla/5.0 (compatible; mi-backlog-proxy)'}});
      const j = await r.json(), d = j && j[id];
      return d && d.success && d.data && d.data.name ? {id: +id, name: String(d.data.name), type: String(d.data.type || '')} : null;
    } catch (e) { return null; }
  }));
  return json({ok: true, apps: apps.filter(Boolean)}, cors);
}

// /steamprice?ids=1,2,3&cc=ES (hasta 40)  → {ok, prices:{id:{f, i, d, c}}}  f = precio final, i = precio sin descuento (céntimos), d = % de descuento, c = moneda.
// Solo salen los juegos que tienen precio en esa región (los gratis o sin salir no).
async function steamPrice(url, cors) {
  const ids = [...new Set(String(url.searchParams.get('ids') || '').split(',').filter(x => /^\d{1,10}$/.test(x)))].slice(0, 40);
  const cc = /^[A-Za-z]{2}$/.test(url.searchParams.get('cc') || '') ? url.searchParams.get('cc').toUpperCase() : 'ES';
  if (!ids.length) return json({ok: true, prices: {}}, cors);
  try {
    const r = await fetch('https://store.steampowered.com/api/appdetails?appids=' + ids.join(',') + '&filters=price_overview&cc=' + cc, {headers: {'User-Agent': 'Mozilla/5.0 (compatible; mi-backlog-proxy)'}});
    const j = await r.json(), prices = {};
    for (const id of ids) { const p = j && j[id] && j[id].success && j[id].data && j[id].data.price_overview; if (p) prices[id] = {f: +p.final || 0, i: +p.initial || 0, d: +p.discount_percent || 0, c: String(p.currency || '')}; }
    return json({ok: true, prices}, cors);
  } catch (e) { return json({ok: false, error: 'upstream'}, cors); }
}

// /steamfind?q=título&cc=ES  → {ok, items:[{id, name}]}  Busca un título en la tienda de Steam (para vincular deseados que no vienen de Steam).
async function steamFind(url, cors) {
  const q = String(url.searchParams.get('q') || '').trim().slice(0, 100);
  const cc = /^[A-Za-z]{2}$/.test(url.searchParams.get('cc') || '') ? url.searchParams.get('cc').toUpperCase() : 'ES';
  if (!q) return json({ok: true, items: []}, cors);
  try {
    const r = await fetch('https://store.steampowered.com/api/storesearch/?term=' + encodeURIComponent(q) + '&l=english&cc=' + cc, {headers: {'User-Agent': 'Mozilla/5.0 (compatible; mi-backlog-proxy)'}});
    const j = await r.json();
    return json({ok: true, items: (j.items || []).filter(x => x && x.id && x.name && (!x.type || x.type === 'app')).slice(0, 6).map(x => ({id: +x.id, name: String(x.name)}))}, cors);
  } catch (e) { return json({ok: false, error: 'upstream'}, cors); }
}

// ---------- proxy de SteamGridDB ----------
async function proxy(req, url, cors) {
  if (req.method !== 'GET') return text('method not allowed', 405, cors);
  let target;
  try { target = new URL(url.searchParams.get('url')); }
  catch (_) { return text('bad url', 400, cors); }
  if (target.protocol !== 'https:' || !ALLOWED_HOSTS.includes(target.hostname))
    return text('forbidden host', 403, cors);

  const h = new Headers({'Accept': 'application/json', 'User-Agent': 'mi-backlog-proxy'});
  const auth = req.headers.get('Authorization');
  if (auth) h.set('Authorization', auth);
  try {
    const r = await fetch(target.toString(), {headers: h});
    const res = new Response(r.body, r);
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    return res;
  } catch (e) {
    return text('upstream error: ' + e.message, 502, cors);
  }
}

// ---------- HowLongToBeat (NO oficial) ----------
// /hltb?q=<título>[&page=N]   → {ok, results:[{id, name, year, main, plus, full, platforms}]}   (horas; 0 = sin dato)
// /hltb?diag=1       → pasos de la consulta, para ver dónde falla si algún día deja de funcionar
// HowLongToBeat no tiene API pública y renombra su endpoint de vez en cuando (/api/search, /api/find, /api/bleed, /api/search/site…).
// Por eso, si la ruta conocida da 404, el Worker la vuelve a descubrir leyendo los scripts de su propia web.
const HLTB = 'https://howlongtobeat.com';
const HLTB_H = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept': 'application/json, text/plain, */*', 'Origin': HLTB, 'Referer': HLTB + '/'
};
const HLTB_PATHS = ['/api/search/site', '/api/bleed', '/api/search', '/api/find'];   // por orden de probabilidad
let hltbKnown = {path: '', variant: 0};   // lo que funcionó la última vez (se conserva mientras el Worker sigue «caliente»)
const hrs = s => { s = +s || 0; return s > 0 ? Math.max(0.5, Math.round(s / 1800) / 2) : 0; };   // segundos → horas (de 0,5 en 0,5)

async function hltbDiscover(steps) {   // busca en los scripts de la web la ruta que hace GET <ruta>/init?t=
  try {
    const home = await fetch(HLTB + '/', {headers: {...HLTB_H, Accept: 'text/html'}});
    steps.push({step: 'discover home', status: home.status});
    if (!home.ok) return '';
    const html = await home.text(), chunks = [...new Set([...html.matchAll(/["'](\/_next\/static\/chunks\/[^"']+\.js)["']/g)].map(m => m[1]))];
    steps.push({step: 'discover chunks', n: chunks.length});
    // los de «pages/_app» y «layout» suelen ser los que llevan la llamada; se prueban primero
    chunks.sort((a, b) => (/(_app|layout|main|search)/.test(b) ? 1 : 0) - (/(_app|layout|main|search)/.test(a) ? 1 : 0));
    for (const c of chunks.slice(0, 14)) {
      const r = await fetch(HLTB + c, {headers: HLTB_H}); if (!r.ok) continue;
      const m = (await r.text()).match(/["'`](\/api\/[A-Za-z0-9_\-/]+?)\/init\?t=/);
      if (m) { steps.push({step: 'discover found', path: m[1]}); return m[1]; }
    }
  } catch (e) { steps.push({step: 'discover error', note: String(e && e.message || e).slice(0, 80)}); }
  return '';
}

const incl = (values = []) => ({mode: 'include', values});
function hltbPayload(variant, terms, auth, page = 1) {
  const rt = {min: null, max: null}, gp = {perspective: incl(), flow: incl(), genre: incl()}, base = {userId: 0, sortCategory: 'popular', rangeCategory: 'main', rangeTime: rt, modifier: ''};
  const games = [
    {...base, platform: incl(), gameplay: gp, year: incl()},                                                                  // formato actual (facetas {mode, values})
    {...base, platform: incl(), gameplay: gp, year: {min: '', max: ''}},                                                      // año como rango
    {...base, platform: incl(), gameplay: gp, year: {min: null, max: null}},                                                  // año como rango nulo
    {...base, platform: incl(), gameplay: gp},                                                                                // sin año
    {...base, platform: incl(), gameplay: {...gp, difficulty: incl()}, rangeYear: {min: '', max: ''}},                        // variante intermedia
    {...base, platform: '', gameplay: {perspective: '', flow: '', genre: '', difficulty: ''}, rangeYear: {min: '', max: ''}}   // formato antiguo
  ][variant];
  const body = {searchType: 'games', searchTerms: terms, searchPage: page, size: 20,
    searchOptions: {games, users: {sortCategory: 'postcount'}, lists: {sortCategory: 'follows'}, filter: '', sort: 0, randomizer: 0}, useCache: true};
  if (auth.hpKey) body[auth.hpKey] = auth.hpVal;
  return body;
}
const HLTB_VARIANTS = 6;

async function hltbToken(path, steps) {   // el token lleva la IP de quien lo pide: se pide y se usa desde el mismo Worker
  const r = await fetch(`${HLTB}${path}/init?t=${Date.now()}`, {headers: HLTB_H});
  steps.push({step: 'init ' + path, status: r.status});
  if (r.status === 429) return {rate: true};
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  if (j && typeof j.token === 'string' && j.token) return {path, token: j.token, hpKey: j.hpKey, hpVal: j.hpVal};
  steps.push({step: 'init ' + path, note: 'sin token en la respuesta'}); return null;
}

const pick = (g, ...ks) => { for (const k of ks) if (g[k] !== undefined && g[k] !== null) return g[k]; return 0; };
function hltbGame(g) {
  const plat = pick(g, 'profile_platform', 'platforms'), pl = Array.isArray(plat) ? plat : String(plat || '').split(',');
  return {id: +pick(g, 'game_id', 'id') || 0, name: String(pick(g, 'game_name', 'name') || ''), year: +pick(g, 'release_world', 'releaseYear') || 0,
    main: hrs(pick(g, 'comp_main', 'gameplayMain')), plus: hrs(pick(g, 'comp_plus', 'gameplayMainExtra')), full: hrs(pick(g, 'comp_100', 'gameplayCompletionist', 'gameplayComplete')),
    platforms: pl.map(x => String(x).trim()).filter(Boolean)};
}

async function hltb(url, cors) {
  const diag = url.searchParams.get('diag') === '1';
  const q = (diag ? 'Celeste' : (url.searchParams.get('q') || '')).trim().slice(0, 100);
  if (!q) return json({ok: false, error: 'missing q'}, cors);
  const page = Math.min(10, Math.max(1, parseInt(url.searchParams.get('page'), 10) || 1));   // páginas de 20 resultados (para seguir cargando al bajar)
  const steps = [], fail = error => json({ok: false, error, steps}, cors);
  try {
    // 1) ruta + token
    let auth = null, tried = new Set(), rate = false;
    const attempt = async path => { if (!path || tried.has(path) || auth) return; tried.add(path); const a = await hltbToken(path, steps); if (a && a.rate) rate = true; else if (a) auth = a; };
    await attempt(hltbKnown.path);
    for (const p of HLTB_PATHS) { await attempt(p); if (auth || rate) break; }
    if (!auth && !rate) await attempt(await hltbDiscover(steps));
    if (rate) return fail('rate');
    if (!auth) return fail('token');
    // 2) búsqueda (se prueba el formato que funcionó y, si da error de formato, los demás)
    const terms = q.split(/\s+/).filter(Boolean), order = [hltbKnown.variant, ...[0, 1, 2, 3, 4, 5].filter(v => v !== hltbKnown.variant)];
    for (const v of order.slice(0, HLTB_VARIANTS)) {
      const h = {...HLTB_H, 'Content-Type': 'application/json', 'x-auth-token': auth.token};
      if (auth.hpKey) { h['x-hp-key'] = auth.hpKey; h['x-hp-val'] = auth.hpVal; }
      const r = await fetch(HLTB + auth.path, {method: 'POST', headers: h, body: JSON.stringify(hltbPayload(v, terms, auth, page))});
      steps.push({step: 'search ' + auth.path + ' v' + v, status: r.status});
      if (r.status === 429) return fail('rate');
      if (!r.ok) { if (diag || v === order[0]) { const t = await r.text().catch(() => ''); steps.push({step: 'body v' + v, note: t.replace(/\s+/g, ' ').slice(0, 120)}); } continue; }   // 400/403 también pueden ser «formato no válido»: se prueba el siguiente
      const d = await r.json().catch(() => null);
      if (!d || !Array.isArray(d.data)) { steps.push({step: 'format', note: 'sin lista de resultados'}); continue; }
      hltbKnown = {path: auth.path, variant: v};
      const results = d.data.slice(0, 20).map(hltbGame); steps.push({step: 'ok', results: results.length});
      return new Response(JSON.stringify({ok: true, results, ...(diag ? {steps} : {})}), {headers: {...cors, 'Content-Type': 'application/json', 'Cache-Control': diag ? 'no-store' : 'public, max-age=21600'}});
    }
    return fail('search');
  } catch (e) {
    steps.push({step: 'error', note: String(e && e.message || e).slice(0, 120)});
    return fail('network');
  }
}

// /steamach?app=<appid>&u=<perfil>  (con «Authorization: Bearer <clave>»)  → {ok, total, done, items:[{n, t, d, h, a, u, i, g, p}]}
//   n = nombre interno, t = título, d = descripción, h = oculto, a = conseguido, u = fecha (s), i / g = icono en color / gris, p = % de jugadores que lo tienen.
//   error: key | notfound | private (el perfil o los «Detalles del juego» no son públicos) | noach (el juego no tiene logros) | upstream | bad
const STEAM_IMG = /^https:\/\/[a-z0-9.-]+\.(steamstatic\.com|akamaihd\.net|steamcommunity\.com|steamusercontent\.com)\//i;
// /ra?q=profile|games|game&u=<usuario>[&g=<id del juego>]  con «Authorization: Bearer <clave de la API de RetroAchievements>»
//   profile → {ok, user, pts, soft, since, pic, total, recent:[{id, t, c, n, m, at}]}
//   games   → {ok, count, games:[{id, t, c, n, m, a, d}]}          (todos los juegos con logros ganados; a = premio más alto)
//   game    → {ok, id, t, c, total, done, pts, items:[{id, t, d, p, i, g, a, h, u, o, r}]}
const RA_API = 'https://retroachievements.org/API/', RA_MEDIA = 'https://media.retroachievements.org';
async function retroAch(req, url, cors) {
  const q = url.searchParams.get('q') || '', u = (url.searchParams.get('u') || '').trim(), g = url.searchParams.get('g') || '';
  const key = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!/^[A-Za-z0-9]{32}$/.test(key)) return json({ok: false, error: 'key'}, cors);
  if (!/^[A-Za-z0-9_.\-]{2,40}$/.test(u)) return json({ok: false, error: 'bad'}, cors);
  const get = async (file, p) => {
    const r = await fetch(RA_API + file + '?' + new URLSearchParams({y: key, ...p}), {headers: {'User-Agent': 'BacklogMGR', Accept: 'application/json'}});
    let b = null; try { b = await r.json(); } catch (e) {}
    return {status: r.status, body: b};
  };
  const bad = r => r.status === 401 || r.status === 403;
  const ts = s => { const t = Date.parse(String(s || '').replace(' ', 'T') + 'Z'); return t ? Math.floor(t / 1000) : 0; };
  const skip = c => /^(events|hubs|standalone)$/i.test(String(c || ''));
  try {
    if (q === 'profile') {
      const [p, c, rc] = await Promise.all([get('API_GetUserProfile.php', {u}), get('API_GetUserCompletionProgress.php', {u, c: '1'}), get('API_GetUserRecentlyPlayedGames.php', {u, c: '5'})]);
      if (bad(p)) return json({ok: false, error: 'key'}, cors);
      if (!p.body || !p.body.User) return json({ok: false, error: p.status === 404 || p.body ? 'notfound' : 'upstream'}, cors);
      const b = p.body;
      return json({ok: true, user: String(b.User), pts: +b.TotalPoints || 0, soft: +b.TotalSoftcorePoints || 0, since: String(b.MemberSince || '').slice(0, 10),
        pic: b.UserPic ? RA_MEDIA + b.UserPic : '', total: c.body && +c.body.Total || 0,
        recent: (Array.isArray(rc.body) ? rc.body : []).slice(0, 5).map(x => ({id: +x.GameID, t: String(x.Title || ''), c: String(x.ConsoleName || ''), n: +x.NumAchieved || 0, m: +x.NumPossibleAchievements || 0, at: ts(x.LastPlayed)}))}, cors);
    }
    if (q === 'games') {
      const out = []; let count = 0;
      for (let o = 0; o < 1500; o += 500) {
        const r = await get('API_GetUserCompletionProgress.php', {u, c: '500', o: String(o)});
        if (bad(r)) return json({ok: false, error: 'key'}, cors);
        if (!r.body || !Array.isArray(r.body.Results)) { if (o === 0) return json({ok: false, error: r.status === 404 || r.body ? 'notfound' : 'upstream'}, cors); break; }
        count = +r.body.Total || count;
        for (const x of r.body.Results) if (!skip(x.ConsoleName)) out.push({id: +x.GameID, t: String(x.Title || ''), c: String(x.ConsoleName || ''), n: +x.NumAwarded || 0, m: +x.MaxPossible || 0, a: String(x.HighestAwardKind || ''), d: ts(x.MostRecentAwardedDate)});
        if (r.body.Results.length < 500) break;
      }
      return json({ok: true, count: count || out.length, games: out}, cors);
    }
    if (q === 'game') {
      if (!/^\d{1,9}$/.test(g)) return json({ok: false, error: 'bad'}, cors);
      const r = await get('API_GetGameInfoAndUserProgress.php', {g, u});
      if (bad(r)) return json({ok: false, error: 'key'}, cors);
      const b = r.body; if (!b || typeof b !== 'object' || !b.Title) return json({ok: false, error: r.status === 404 || b ? 'notfound' : 'upstream'}, cors);
      const ach = Object.values(b.Achievements || {}); if (!ach.length) return json({ok: false, error: 'noach'}, cors);
      const players = +b.NumDistinctPlayers || +b.NumDistinctPlayersCasual || 0;
      const items = ach.map(a => {
        const e = a.DateEarnedHardcore || a.DateEarned || '', badge = String(a.BadgeName || '').replace(/[^0-9A-Za-z_]/g, '');
        return {id: +a.ID, t: String(a.Title || ''), d: String(a.Description || ''), p: +a.Points || 0, i: RA_MEDIA + '/Badge/' + badge + '.png', g: RA_MEDIA + '/Badge/' + badge + '_lock.png',
          a: !!e, h: !!a.DateEarnedHardcore, u: ts(e), o: +a.DisplayOrder || 0, r: players ? Math.round((+a.NumAwardedHardcore || +a.NumAwarded || 0) / players * 1000) / 10 : -1};
      });
      return json({ok: true, id: +g, t: String(b.Title), c: String(b.ConsoleName || ''), total: items.length, done: items.filter(x => x.a).length, pts: items.filter(x => x.a).reduce((s, x) => s + x.p, 0), items}, cors);
    }
    if (q === 'catalog') {   // todos los juegos con logros de una consola (para buscar uno que aún no has jugado en RA)
      const c = url.searchParams.get('c') || ''; if (!/^\d{1,3}$/.test(c)) return json({ok: false, error: 'bad'}, cors);
      const r = await get('API_GetGameList.php', {i: c, f: '1'});
      if (bad(r)) return json({ok: false, error: 'key'}, cors);
      if (!Array.isArray(r.body)) return json({ok: false, error: 'upstream'}, cors);
      const games = r.body.filter(x => x && x.Title && !/~(hack|demo|homebrew|prototype|unlicensed)~/i.test(x.Title)).map(x => ({id: +x.ID, t: String(x.Title)}));
      return json({ok: true, c: r.body[0] ? String(r.body[0].ConsoleName || '') : '', games}, cors);
    }
    return json({ok: false, error: 'bad'}, cors);
  } catch (e) { return json({ok: false, error: 'upstream'}, cors); }
}

async function steamAch(req, url, cors) {
  const app = url.searchParams.get('app') || '', t = steamTarget(url.searchParams.get('u'));
  if (!/^\d{1,10}$/.test(app) || !t) return json({ok: false, error: 'bad'}, cors);
  const key = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!/^[A-Za-z0-9]{32}$/.test(key)) return json({ok: false, error: 'key'}, cors);
  const get = async (path, q, withKey = true) => {
    const r = await fetch('https://api.steampowered.com/' + path + '?' + new URLSearchParams({...(withKey ? {key} : {}), format: 'json', ...q}));
    let b = null; try { b = await r.json(); } catch (e) {}
    return {status: r.status, body: b};
  };
  try {
    let id = (t.match(/\d{17}/) || [''])[0];
    if (!id) {
      const v = await get('ISteamUser/ResolveVanityURL/v1/', {vanityurl: t.split('/')[2]});
      if (v.status === 401 || v.status === 403) return json({ok: false, error: 'key'}, cors);
      if (!v.body || !v.body.response || v.body.response.success !== 1) return json({ok: false, error: v.body ? 'notfound' : 'upstream'}, cors);
      id = v.body.response.steamid;
    }
    const [sc, pl, gl] = await Promise.all([
      get('ISteamUserStats/GetSchemaForGame/v2/', {appid: app, l: 'english'}),
      get('ISteamUserStats/GetPlayerAchievements/v1/', {steamid: id, appid: app, l: 'english'}),
      get('ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/', {gameid: app}, false).catch(() => ({body: null}))
    ]);
    if (sc.status === 401 || (sc.status === 403 && !pl.body)) return json({ok: false, error: 'key'}, cors);
    const ps = pl.body && pl.body.playerstats;
    if (ps && ps.success === false) return json({ok: false, error: /not public/i.test(String(ps.error)) ? 'private' : /no stats|not have/i.test(String(ps.error)) ? 'noach' : 'upstream'}, cors);
    if (pl.status === 401) return json({ok: false, error: 'key'}, cors);
    if (pl.status === 403) return json({ok: false, error: 'private'}, cors);
    const schema = sc.body && sc.body.game && sc.body.game.availableGameStats && sc.body.game.availableGameStats.achievements;
    if (!Array.isArray(schema) || !schema.length) return json({ok: false, error: sc.body ? 'noach' : 'upstream'}, cors);
    if (!ps || !Array.isArray(ps.achievements)) return json({ok: false, error: pl.body ? 'noach' : 'upstream'}, cors);
    const mine = new Map(ps.achievements.map(a => [a.apiname, a]));
    const pct = new Map((((gl.body || {}).achievementpercentages || {}).achievements || []).map(a => [a.name, Math.round((+a.percent || 0) * 10) / 10]));
    const img = u => (typeof u === 'string' && STEAM_IMG.test(u) ? u : '');
    const items = schema.map(s => { const m = mine.get(s.name) || {}, a = m.achieved === 1; return {n: String(s.name), t: String(s.displayName || s.name), d: String(s.description || ''), h: s.hidden === 1, a, u: a ? +m.unlocktime || 0 : 0, i: img(s.icon), g: img(s.icongray), p: pct.has(s.name) ? pct.get(s.name) : -1}; });
    return json({ok: true, total: items.length, done: items.filter(x => x.a).length, items}, cors);
  } catch (e) { return json({ok: false, error: 'upstream'}, cors); }
}
