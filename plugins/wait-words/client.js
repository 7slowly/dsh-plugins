/** @local/dsh-wait-words: browser half. Wordbooks are fetched live from the Host. */
window.__ModuleLoader__.load({
  id: '@local/dsh-wait-words',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'waitWords';
    const API_WORDS = '/dsh-wait-words/api/words';
    const POPUP_DELAY_MS = 5000;
    const HIDE_LINGER_MS = 1500;
    const PREFS_KEY = 'dsh-wait-words.prefs';
    const LEGACY_KEY = 'dsh-wait-words.progress';

    const LANGS = ['zh', 'both', 'en'];
    const LANGTAG = { zh: '中', both: '双语', en: 'EN' };
    const EN = {
      title: 'Wait words', done: 'Session finished', hide: 'Hide',
      modeWord: 'Words', modePhrase: 'Phrases', switchLang: 'Switch language',
      refresh: 'Refresh words', loading: 'Loading words…',
      empty: 'No words yet. Set sourceUrl / sourcePath, or place ~/.dsh/wait-words.json, then press ↻.',
      failed: 'Word source failed: ',
      hint: 'Click the card, then type · Backspace erases · Enter clears · Tab reveals · Esc hides · Ctrl+Alt+V summons',
    };
    const ZH = {
      title: '等待时的单词卡', done: '会话已完成', hide: '隐藏',
      modeWord: '单词', modePhrase: '口语', switchLang: '切换语言',
      refresh: '刷新词源', loading: '正在获取词源…',
      empty: '还没有词源：配置 sourceUrl / sourcePath，或放 ~/.dsh/wait-words.json，再点 ↻ 刷新',
      failed: '词源获取失败：',
      hint: '点击卡片后拼写 · 退格/删除删一个字母 · 回车清空 · Tab 查看答案 · Esc 隐藏 · Ctrl+Alt+V 呼出',
    };

    const CSS = [
      ".ww-card{position:fixed;right:20px;bottom:20px;z-index:60;width:280px;box-sizing:border-box;padding:12px 14px;border-radius:12px;",
      "background:var(--dsw-alias-card-fill,var(--dsw-alias-toast-bg,#fff));",
      "color:var(--dsw-alias-label-primary,#1f2328);border:1px solid var(--dsw-alias-border-l,#d0d7de);",
      "box-shadow:0 8px 24px rgba(0,0,0,.16);font-family:inherit;outline:none}",
      ".ww-head{display:flex;align-items:center;gap:8px;font-size:12px}",
      ".ww-title{font-weight:600}",
      ".ww-progress{margin-left:auto;color:var(--dsw-alias-label-tertiary,#888)}",
      ".ww-btn{border:1px solid var(--dsw-alias-border-l,#d0d7de);background:transparent;color:inherit;cursor:pointer;border-radius:6px;font-size:11px;line-height:1;padding:3px 6px}",
      ".ww-btn:hover{background:var(--dsw-alias-interactive-bg-hover,#f2f3f5)}",
      ".ww-close{border:0;background:transparent;color:inherit;cursor:pointer;font-size:18px;line-height:1;padding:0 2px}",
      ".ww-modes{display:flex;gap:6px;margin-top:10px}",
      ".ww-active{background:var(--dsw-alias-interactive-bg-hover,#f2f3f5);border-color:var(--dsw-alias-brand-primary,#5279D8)}",
      ".ww-banner{margin-top:8px;padding:6px 8px;border-radius:8px;font-size:12px;background:var(--dsw-alias-interactive-bg-hover,#f2f3f5)}",
      ".ww-trans{min-height:36px;margin-top:10px;text-align:center;font-size:14px;line-height:1.5;color:var(--dsw-alias-label-secondary,#666)}",
      ".ww-word{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:12px 0}",
      ".ww-char{display:inline-flex;align-items:center;justify-content:center;width:20px;height:34px;border-bottom:2px solid var(--dsw-alias-border-l,#bbb);font:600 20px/1 ui-monospace,SFMono-Regular,Consolas,monospace}",
      ".ww-space{width:10px;border:0}",
      ".ww-card.ww-phrase .ww-char{width:15px;font-size:16px}",
      ".ww-card.ww-phrase .ww-space{width:8px}",
      ".ww-ok{color:var(--dsw-alias-state-success-primary,#238636);border-color:currentColor}",
      ".ww-reveal{color:var(--dsw-alias-label-secondary,#777)}",
      ".ww-cursor{animation:ww-blink 1s steps(1) infinite}",
      "@keyframes ww-blink{50%{border-color:transparent}}",
      ".ww-hint{margin-top:8px;text-align:center;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary,#888)}",
      ".ww-empty{margin:16px 0 8px;text-align:center;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary,#666)}",
      "@media(max-width:520px){.ww-card{right:12px;bottom:12px;width:250px}}",
    ].join("");

    function identity(value) { return value; }

    function entries(value) {
      return (Array.isArray(value) ? value : [])
        .map((item) => (Array.isArray(item) && item.length >= 2 ? [String(item[0]), String(item[1] || ''), String(item[2] || '')] : null))
        .filter((item) => item && item[0]);
    }

    async function fetchWords(force) {
      const res = await fetch(API_WORDS + (force ? '?force=1' : ''), { signal: AbortSignal.timeout(9000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      return {
        words: entries(data.words), phrases: entries(data.phrases),
        source: String(data.source || 'none'), error: data.ok ? '' : String(data.error || ''),
      };
    }

    function readPrefs() {
      const base = { lang: 'zh', mode: 'word', wordCursor: 0, phraseCursor: 0 };
      try {
        const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
        if (LANGS.includes(p.lang)) base.lang = p.lang;
        if (p.mode === 'word' || p.mode === 'phrase') base.mode = p.mode;
        if (Number.isInteger(p.wordCursor) && p.wordCursor >= 0) base.wordCursor = p.wordCursor;
        if (Number.isInteger(p.phraseCursor) && p.phraseCursor >= 0) base.phraseCursor = p.phraseCursor;
        return base;
      } catch (_) {
        try {
          const old = JSON.parse(localStorage.getItem(LEGACY_KEY) || '{}');
          if (Number.isInteger(old.cursor) && old.cursor >= 0) base.wordCursor = old.cursor;
        } catch (_) {}
        return base;
      }
    }

    function savePrefs(patch) {
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(Object.assign(readPrefs(), patch))); } catch (_) {}
    }

    // Spaces in phrases are typed for the learner: skip them before and after a hit.
    function expected(name, typed) {
      let i = typed;
      while (i < name.length && name[i] === ' ') i++;
      return i;
    }
    function advance(name, pos) {
      let next = pos + 1;
      while (next < name.length && name[next] === ' ') next++;
      return next;
    }
    function erase(name, typed) {
      let next = Math.max(0, typed - 1);
      while (next > 0 && name[next] === ' ') next--;
      return next;
    }

    function makeCard() {
      return function WaitWordsCard(props) {
        const sessionState = props && typeof props.useSessions === 'function'
          ? props.useSessions(identity)
          : { ids: [], byId: {} };
        const ids = Array.isArray(sessionState.ids) ? sessionState.ids : [];
        const byId = sessionState.byId || {};
        const anyRunning = ids.some((id) => {
          const row = byId[id];
          return !!(row && row.running && row.origin !== 'subagent');
        });

        const initial = readPrefs();
        const [visible, setVisible] = React.useState(false);
        const [lang, setLang] = React.useState(initial.lang);
        const [mode, setMode] = React.useState(initial.mode);
        const [wordCursor, setWordCursor] = React.useState(initial.wordCursor);
        const [phraseCursor, setPhraseCursor] = React.useState(initial.phraseCursor);
        const [typed, setTyped] = React.useState(0);
        const [revealed, setRevealed] = React.useState(false);
        const [banner, setBanner] = React.useState('');
        const [feed, setFeed] = React.useState({ words: [], phrases: [], source: 'loading', error: '' });
        const card = React.useRef(null);
        const visibleRef = React.useRef(visible);
        const runningRef = React.useRef(anyRunning);
        const prevRunning = React.useRef(anyRunning);
        const suppressed = React.useRef(false);
        const arm = React.useRef(null);
        const hideTimer = React.useRef(null);

        const list = mode === 'phrase' ? feed.phrases : feed.words;
        const cursor = mode === 'phrase' ? phraseCursor : wordCursor;
        const setCursor = mode === 'phrase' ? setPhraseCursor : setWordCursor;
        const cursorKey = mode === 'phrase' ? 'phraseCursor' : 'wordCursor';
        const index = list.length ? cursor % list.length : 0;
        const entry = list[index] || ['', '', ''];
        const name = entry[0];
        const zh = entry[1];
        const en = entry[2];
        const t = lang === 'en' ? EN : ZH;
        const gloss = lang === 'zh' ? zh : lang === 'en' ? (en || zh) : (en ? zh + ' · ' + en : zh);

        function loadFeed(force) {
          if (force) setFeed((prev) => ({ ...prev, source: 'loading', error: '' }));
          fetchWords(force)
            .then((next) => setFeed(next))
            .catch((error) => setFeed({ words: [], phrases: [], source: 'error', error: String(error) }));
        }

        React.useEffect(() => { loadFeed(false); }, []);
        React.useEffect(() => { visibleRef.current = visible; }, [visible]);
        React.useEffect(() => { runningRef.current = anyRunning; }, [anyRunning]);
        React.useEffect(() => { setTyped(0); setRevealed(false); }, [mode, index]);

        function clearTimers() {
          if (arm.current) { clearTimeout(arm.current); arm.current = null; }
          if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
        }

        function hide(doSuppress) {
          clearTimers();
          if (doSuppress) suppressed.current = true;
          setVisible(false); setBanner(''); setTyped(0); setRevealed(false);
        }

        function complete() {
          if (!list.length) return;
          setTyped(0); setRevealed(false);
          setCursor((value) => {
            const next = (value + 1) % list.length;
            savePrefs({ [cursorKey]: next });
            return next;
          });
        }

        function switchMode(next) {
          if (next === mode) return;
          setMode(next); savePrefs({ mode: next });
          setTyped(0); setRevealed(false);
          if (card.current) card.current.focus();
        }

        function switchLang() {
          const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
          setLang(next); savePrefs({ lang: next });
          if (card.current) card.current.focus();
        }

        // Auto popup: arm on the idle -> running transition, close on the way back.
        React.useEffect(() => {
          if (!prevRunning.current && anyRunning) {
            suppressed.current = false;
            setBanner('');
            if (!visibleRef.current) {
              arm.current = setTimeout(() => {
                arm.current = null;
                if (!runningRef.current || suppressed.current) return;
                setVisible(true);
              }, POPUP_DELAY_MS);
            }
          }
          if (prevRunning.current && !anyRunning) {
            if (arm.current) { clearTimeout(arm.current); arm.current = null; }
            if (visibleRef.current) {
              setBanner(t('done'));
              hideTimer.current = setTimeout(() => {
                hideTimer.current = null;
                setVisible(false); setBanner(''); setTyped(0); setRevealed(false);
              }, HIDE_LINGER_MS);
            }
          }
          prevRunning.current = anyRunning;
        }, [anyRunning]);

        React.useEffect(() => () => clearTimers(), []);

        // Physical-key shortcut: event.code survives macOS Option+V producing the root sign.
        React.useEffect(() => {
          function onSummon(event) {
            if (!event.ctrlKey || !event.altKey || event.code !== 'KeyV') return;
            event.preventDefault();
            if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
            suppressed.current = false;
            setBanner('');
            setVisible((value) => !value);
          }
          document.addEventListener('keydown', onSummon);
          return () => document.removeEventListener('keydown', onSummon);
        }, []);

        React.useEffect(() => {
          function onKey(event) {
            if (!visible || !name || document.activeElement !== card.current) return;
            if (event.key === 'Escape') { event.preventDefault(); hide(true); return; }
            if (event.key === 'Tab') {
              event.preventDefault(); setRevealed((value) => !value); setTyped(0); return;
            }
            if (event.key === 'Backspace' || event.key === 'Delete') {
              event.preventDefault();
              if (revealed) setRevealed(false);
              setTyped((value) => erase(name, value));
              return;
            }
            if (event.key === 'Enter') {
              event.preventDefault(); setRevealed(false); setTyped(0); return;
            }
            if (event.key === ' ') { event.preventDefault(); return; }
            if (event.key.length !== 1 || !/[a-zA-Z'-]/.test(event.key)) return;
            event.preventDefault();
            if (revealed) setRevealed(false);
            const pos = expected(name, typed);
            if (pos < name.length && event.key.toLowerCase() === name[pos].toLowerCase()) {
              const next = advance(name, pos);
              if (next >= name.length) complete(); else setTyped(next);
            } else { setTyped(0); }
          }
          document.addEventListener('keydown', onKey);
          return () => document.removeEventListener('keydown', onKey);
        }, [visible, typed, revealed, mode, index, name]);

        const letters = name.split('').map((ch, i) => {
          const isSpace = ch === ' ';
          return h('span', {
            key: i,
            className: 'ww-char' + (isSpace ? ' ww-space' : '') +
              (i < typed ? ' ww-ok' : '') +
              (revealed ? ' ww-reveal' : '') +
              (i === typed && !revealed ? ' ww-cursor' : ''),
          }, revealed || i < typed ? ch : '');
        });

        const emptyText = feed.source === 'loading'
          ? t('loading')
          : feed.error ? t('failed') + feed.error : t('empty');

        return h(React.Fragment, null,
          h('style', { id: 'ww-styles' }, CSS),
          visible ? h('section', {
            className: 'ww-card' + (mode === 'phrase' ? ' ww-phrase' : ''),
            tabIndex: 0, ref: card, 'aria-label': t('title'),
            onMouseDown(event) {
              if (!event.target || !event.target.closest || !event.target.closest('button')) card.current.focus();
            },
          },
            h('div', { className: 'ww-head' },
              h('span', { className: 'ww-title' }, t('title')),
              h('span', { className: 'ww-progress' }, list.length ? (index + 1) + ' / ' + list.length : '—'),
              h('button', {
                className: 'ww-btn', type: 'button', 'aria-label': t('refresh'), title: t('refresh'),
                onClick() { loadFeed(true); if (card.current) card.current.focus(); },
              }, '↻'),
              h('button', {
                className: 'ww-btn', type: 'button', 'aria-label': t('switchLang'),
                title: t('switchLang'), onClick: switchLang,
              }, LANGTAG[lang]),
              h('button', {
                className: 'ww-close', type: 'button', 'aria-label': t('hide'),
                onClick() { hide(true); },
              }, '×')),
            h('div', { className: 'ww-modes' },
              h('button', {
                className: 'ww-btn' + (mode === 'word' ? ' ww-active' : ''), type: 'button',
                onClick() { switchMode('word'); },
              }, t('modeWord')),
              h('button', {
                className: 'ww-btn' + (mode === 'phrase' ? ' ww-active' : ''), type: 'button',
                onClick() { switchMode('phrase'); },
              }, t('modePhrase'))),
            banner ? h('div', { className: 'ww-banner', role: 'status' }, banner) : null,
            list.length
              ? h(React.Fragment, null,
                  h('div', { className: 'ww-trans' }, gloss),
                  h('div', { className: 'ww-word' }, letters),
                  h('div', { className: 'ww-hint' }, t('hint')))
              : h('div', { className: 'ww-empty' }, emptyText),
          ) : null,
        );
      };
    }

    function apply(ctx) {
      try {
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'wait-words: locale dictionaries');
      } catch (_) { /* locale service missing: the card keeps its own dictionaries */ }
      ctx.slots.inject('shell.overlay', () => ctx.slots.register(
        { name: 'shell.overlay', id: 'wait-words', order: 90001 },
        makeCard(),
      ));
    }

    return { inject: ['slots', 'locale'], apply };
  },
});
