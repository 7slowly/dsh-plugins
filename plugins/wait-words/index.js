/** Host half: live wordbook source behind one admitted API route. */
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
let z = null;
try { const mod = require('@deepseek-ai/schemastery'); z = mod.default || mod; } catch (_) {}

export const Config = z ? z.object({
  sourceUrl: z.string().default(''),
  sourcePath: z.string().default(''),
  refreshSec: z.natural().min(5).max(3600).default(60),
}) : undefined;

const ROUTES = ['/dsh-wait-words/api/words', '/api/dsh-wait-words/words'];
const MAX_ENTRIES = 5000;

function sendJson(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function admitted(req, res, connection) {
  const verdict = connection?.admit?.(req);
  if (verdict && typeof verdict === 'object' && 'rejection' in verdict) {
    const code = verdict.rejection;
    res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(code === 401 ? 'unauthorized' : 'forbidden');
    return false;
  }
  return true;
}

function toEntry(item) {
  let word = '', zh = '', en = '';
  if (Array.isArray(item)) {
    word = String(item[0] ?? ''); zh = String(item[1] ?? ''); en = String(item[2] ?? '');
  } else if (item && typeof item === 'object') {
    word = String(item.word ?? item.name ?? item.text ?? '');
    const rawZh = item.zh ?? item.trans ?? item.translation ?? '';
    zh = Array.isArray(rawZh) ? rawZh.join('；') : String(rawZh);
    en = String(item.en ?? item.note ?? '');
  }
  return word && /^[a-zA-Z' -]+$/.test(word) ? [word, zh, en] : null;
}

function normalize(raw) {
  const list = (value) => (Array.isArray(value) ? value : [])
    .map(toEntry).filter(Boolean).slice(0, MAX_ENTRIES);
  return {
    words: list(Array.isArray(raw) ? raw : raw?.words),
    phrases: list(Array.isArray(raw) ? [] : raw?.phrases),
  };
}

async function loadSource(config) {
  if (config.sourceUrl) {
    const res = await fetch(config.sourceUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { source: 'url', ...normalize(await res.json()) };
  }
  const home = process.env.DSH_HOME || join(homedir(), '.dsh');
  const path = config.sourcePath || join(home, 'wait-words.json');
  if (existsSync(path)) {
    return { source: config.sourcePath ? 'path' : 'home', ...normalize(JSON.parse(readFileSync(path, 'utf8'))) };
  }
  // Default: the JSON files shipped with this bundle, read at runtime.
  const words = JSON.parse(readFileSync(new URL('./data/words.json', import.meta.url), 'utf8'));
  const phrases = JSON.parse(readFileSync(new URL('./data/phrases.json', import.meta.url), 'utf8'));
  return { source: 'bundled', ...normalize({ words, phrases }) };
}

export function apply(ctx, rawConfig) {
  const config = rawConfig || {};
  const cacheMs = (config.refreshSec || 60) * 1000;
  let cache = null;
  let pending = null;

  function snapshot(force) {
    if (!force && cache && Date.now() - cache.ts < cacheMs) return Promise.resolve(cache.value);
    if (pending) return pending;
    pending = loadSource(config)
      .then((data) => {
        const value = { ok: true, ts: Date.now(), ...data, count: { words: data.words.length, phrases: data.phrases.length } };
        cache = { ts: Date.now(), value };
        return value;
      })
      .catch((error) => ({
        ok: false, ts: Date.now(), source: config.sourceUrl ? 'url' : 'local',
        words: [], phrases: [], count: { words: 0, phrases: 0 },
        error: error instanceof Error ? error.message : String(error),
      }))
      .finally(() => { pending = null; });
    return pending;
  }

  ctx.inject(['webServer'], (hostCtx) => {
    const disposers = [];
    for (const path of ROUTES) {
      try {
        disposers.push(hostCtx.webServer.register({
          kind: 'exact', path,
          handler: async (req, res) => {
            if (!admitted(req, res, hostCtx.get('connection'))) return;
            if (req.method !== 'GET') { sendJson(res, 405, { ok: false, error: 'method not allowed' }); return; }
            const force = new URL(req.url ?? '/', 'http://x').searchParams.get('force') === '1';
            sendJson(res, 200, await snapshot(force));
          },
        }));
      } catch (error) {
        hostCtx.logger?.warn?.(`[wait-words] route ${path} unavailable: ${error}`);
      }
    }
    hostCtx.effect(() => () => { for (const dispose of disposers) dispose(); }, 'wait-words: API routes');
  });
}
