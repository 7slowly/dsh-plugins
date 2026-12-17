/** @local/dsh-wait-words: browser half. Self-contained, no network, no build step. */
window.__ModuleLoader__.load({
  id: '@local/dsh-wait-words',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'waitWords';
    const POPUP_DELAY_MS = 5000;
    const HIDE_LINGER_MS = 1500;
    const PREFS_KEY = 'dsh-wait-words.prefs';
    const LEGACY_KEY = 'dsh-wait-words.progress';

    // Hand-curated offline wordbook: [word, Chinese gloss]. No external dataset.
    const WORDS = [
      ['abandon', 'v. 放弃'], ['absorb', 'v. 吸收'], ['abstract', 'a. 抽象的'],
      ['accelerate', 'v. 加速'], ['accommodate', 'v. 容纳'], ['accumulate', 'v. 积累'],
      ['accurate', 'a. 准确的'], ['acknowledge', 'v. 承认'], ['acquire', 'v. 获得'],
      ['adapt', 'v. 适应'], ['adequate', 'a. 足够的'], ['adjacent', 'a. 毗邻的'],
      ['advocate', 'v. 提倡'], ['aesthetic', 'a. 审美的'], ['aggregate', 'n. 总量'],
      ['allocate', 'v. 分配'], ['ambiguous', 'a. 模棱两可的'], ['analyze', 'v. 分析'],
      ['anticipate', 'v. 预料'], ['apparent', 'a. 明显的'], ['appropriate', 'a. 恰当的'],
      ['arbitrary', 'a. 任意的'], ['assess', 'v. 评估'], ['assume', 'v. 假定'],
      ['attribute', 'v. 归因于'], ['authentic', 'a. 真实的'], ['beneficial', 'a. 有益的'],
      ['capacity', 'n. 容量'], ['coherent', 'a. 连贯的'], ['collaborate', 'v. 协作'],
      ['compensate', 'v. 补偿'], ['competent', 'a. 胜任的'], ['comprehensive', 'a. 全面的'],
      ['concentrate', 'v. 集中'], ['consequence', 'n. 后果'], ['consistent', 'a. 一致的'],
      ['constitute', 'v. 构成'], ['contemporary', 'a. 当代的'], ['contradict', 'v. 反驳'],
      ['contribute', 'v. 贡献'], ['convey', 'v. 传达'], ['crucial', 'a. 关键的'],
      ['deliberate', 'a. 蓄意的'], ['demonstrate', 'v. 论证'], ['derive', 'v. 源于'],
      ['diminish', 'v. 减少'], ['distinct', 'a. 截然不同的'], ['efficient', 'a. 高效的'],
      ['eliminate', 'v. 消除'], ['emerge', 'v. 出现'], ['emphasize', 'v. 强调'],
      ['enhance', 'v. 增强'], ['evaluate', 'v. 评价'], ['evident', 'a. 明显的'],
      ['explicit', 'a. 明确的'], ['facilitate', 'v. 促进'], ['fundamental', 'a. 基本的'],
      ['generate', 'v. 产生'], ['guarantee', 'v. 保证'], ['identical', 'a. 完全相同的'],
      ['implement', 'v. 实施'], ['imply', 'v. 暗示'], ['incentive', 'n. 激励'],
      ['indicate', 'v. 表明'], ['inevitable', 'a. 不可避免的'], ['innovative', 'a. 创新的'],
      ['integrate', 'v. 整合'], ['interpret', 'v. 解释'], ['justify', 'v. 证明正当'],
      ['maintain', 'v. 维持'], ['moderate', 'a. 适度的'], ['negotiate', 'v. 协商'],
      ['obtain', 'v. 获得'], ['persistent', 'a. 持续的'], ['potential', 'a. 潜在的'],
      ['precise', 'a. 精确的'], ['prevail', 'v. 盛行'], ['prioritize', 'v. 优先处理'],
      ['prompt', 'v. 促使'], ['reinforce', 'v. 强化'], ['reluctant', 'a. 不情愿的'],
      ['resilient', 'a. 有韧性的'], ['restrict', 'v. 限制'], ['subsequent', 'a. 随后的'],
      ['substantial', 'a. 大量的'], ['sufficient', 'a. 充足的'], ['sustain', 'v. 维持'],
      ['tremendous', 'a. 巨大的'], ['verify', 'v. 核实'], ['viable', 'a. 可行的'],
    ];

    // Short English glosses for the wordbook, written for this plugin.
    const GLOSS_EN = {
      abandon: 'to give up completely', absorb: 'to take in', abstract: 'not concrete',
      accelerate: 'to speed up', accommodate: 'to make room for', accumulate: 'to pile up',
      accurate: 'correct and exact', acknowledge: 'to admit or recognize', acquire: 'to gain',
      adapt: 'to adjust to change', adequate: 'enough', adjacent: 'next to',
      advocate: 'to publicly support', aesthetic: 'related to beauty', aggregate: 'a total',
      allocate: 'to assign a share', ambiguous: 'open to more than one meaning', analyze: 'to study in detail',
      anticipate: 'to expect beforehand', apparent: 'clearly visible', appropriate: 'suitable',
      arbitrary: 'based on random choice', assess: 'to evaluate', assume: 'to suppose',
      attribute: 'to credit as a cause', authentic: 'genuine', beneficial: 'helpful',
      capacity: 'the amount something holds', coherent: 'logically connected', collaborate: 'to work together',
      compensate: 'to make up for', competent: 'capable', comprehensive: 'covering everything',
      concentrate: 'to focus', consequence: 'a result', consistent: 'steady and unchanging',
      constitute: 'to make up', contemporary: 'of the present time', contradict: 'to say the opposite',
      contribute: 'to give a part', convey: 'to communicate', crucial: 'decisively important',
      deliberate: 'done on purpose', demonstrate: 'to show clearly', derive: 'to come from',
      diminish: 'to become smaller', distinct: 'clearly different', efficient: 'without waste',
      eliminate: 'to remove', emerge: 'to appear', emphasize: 'to stress',
      enhance: 'to improve', evaluate: 'to judge the value of', evident: 'obvious',
      explicit: 'stated plainly', facilitate: 'to make easier', fundamental: 'basic',
      generate: 'to produce', guarantee: 'to promise', identical: 'exactly the same',
      implement: 'to put into effect', imply: 'to suggest indirectly', incentive: 'a motive to act',
      indicate: 'to point out', inevitable: 'unavoidable', innovative: 'introducing new ideas',
      integrate: 'to combine into one', interpret: 'to explain the meaning', justify: 'to show to be right',
      maintain: 'to keep in good state', moderate: 'not extreme', negotiate: 'to discuss terms',
      obtain: 'to get', persistent: 'continuing steadily', potential: 'possible in the future',
      precise: 'exact', prevail: 'to win out', prioritize: 'to order by importance',
      prompt: 'to cause an action', reinforce: 'to strengthen', reluctant: 'unwilling',
      resilient: 'able to recover quickly', restrict: 'to limit', subsequent: 'following later',
      substantial: 'large in amount', sufficient: 'as much as needed', sustain: 'to keep going',
      tremendous: 'very great', verify: 'to check the truth of', viable: 'workable',
    };

    // Everyday spoken expressions: [phrase, Chinese gloss, English note].
    const PHRASES = [
      ["What's up", '最近怎么样；怎么了', 'casual greeting'],
      ['How is it going', '最近还好吗', 'how are you doing'],
      ['Long time no see', '好久不见', 'greeting after a long gap'],
      ['No worries', '没关系；别担心', 'it is fine, do not worry'],
      ['Never mind', '没事；别在意', 'forget it'],
      ['My bad', '我的错', 'my mistake'],
      ['Sounds good', '听起来不错；就这么定', 'that works for me'],
      ['Fair enough', '有道理；行吧', 'that is reasonable'],
      ['No big deal', '没什么大不了', 'not a problem'],
      ['You got it', '没问题；明白了', 'sure, I will do it'],
      ["I'm down", '我加入；我愿意', 'I am in'],
      ['Make sense', '说得通；有道理', 'that is logical'],
      ['Hang on', '等一下', 'wait a moment'],
      ['Take your time', '不着急', 'no rush'],
      ["I'm on my way", '我在路上了', 'I am coming now'],
      ["Let's call it a day", '今天就到这儿吧', 'let us stop working for today'],
      ['It is up to you', '你决定', 'you decide'],
      ['Give me a hand', '搭把手', 'help me'],
      ['Keep me posted', '随时告诉我进展', 'keep me updated'],
      ['Cut to the chase', '直说吧', 'get to the point'],
      ['Sleep on it', '再想想，明天再定', 'decide later after resting'],
      ['On the same page', '想法一致', 'in agreement'],
      ['Fingers crossed', '祈祷顺利', 'hoping for good luck'],
      ['Speak of the devil', '说曹操曹操到', 'the person we mentioned appears'],
      ['Break a leg', '祝你好运', 'good luck before a performance'],
      ['Piece of cake', '小菜一碟', 'very easy'],
      ['Hit the road', '出发；上路', 'let us leave'],
      ["I'm all ears", '洗耳恭听', 'I am listening'],
      ["Let's grab a bite", '去吃点东西吧', 'let us get something to eat'],
      ['Get the hang of it', '上手了；摸到门道', 'learn how to do it'],
      ["I'm beat", '我累坏了', 'I am exhausted'],
      ['Wrap it up', '收尾吧', 'finish it'],
      ['Just in case', '以防万一', 'as a precaution'],
      ['Touch base', '碰一下；简短同步', 'briefly sync'],
      ['That is on me', '我请客；算我的', 'my treat'],
      ['That is a bummer', '真遗憾', 'that is disappointing'],
      ['Not my cup of tea', '不是我的菜', 'not my preference'],
      ['Do not mention it', '不客气', 'you are welcome'],
      ["I'll keep that in mind", '我记下了', 'I will remember'],
      ["I'll catch you later", '回头聊', 'see you later'],
    ];

    const LANGS = ['zh', 'both', 'en'];
    const LANGTAG = { zh: '中', both: '双语', en: 'EN' };
    const EN = {
      title: 'Wait words', done: 'Session finished', hide: 'Hide',
      modeWord: 'Words', modePhrase: 'Phrases', switchLang: 'Switch language',
      hint: 'Click the card, then type · Backspace erases · Enter clears · Tab reveals · Esc hides · Ctrl+Alt+V summons',
    };
    const ZH = {
      title: '等待时的单词卡', done: '会话已完成', hide: '隐藏',
      modeWord: '单词', modePhrase: '口语', switchLang: '切换语言',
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
      "@media(max-width:520px){.ww-card{right:12px;bottom:12px;width:250px}}",
    ].join("");

    function identity(value) { return value; }

    function readPrefs() {
      const base = { lang: 'zh', mode: 'word', wordCursor: 0, phraseCursor: 0 };
      try {
        const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
        if (LANGS.includes(p.lang)) base.lang = p.lang;
        if (p.mode === 'word' || p.mode === 'phrase') base.mode = p.mode;
        if (Number.isInteger(p.wordCursor) && p.wordCursor >= 0) base.wordCursor = p.wordCursor % WORDS.length;
        if (Number.isInteger(p.phraseCursor) && p.phraseCursor >= 0) base.phraseCursor = p.phraseCursor % PHRASES.length;
        return base;
      } catch (_) {
        // Migrate the first version's single cursor, if present.
        try {
          const old = JSON.parse(localStorage.getItem(LEGACY_KEY) || '{}');
          if (Number.isInteger(old.cursor) && old.cursor >= 0) base.wordCursor = old.cursor % WORDS.length;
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
        const card = React.useRef(null);
        const visibleRef = React.useRef(visible);
        const runningRef = React.useRef(anyRunning);
        const prevRunning = React.useRef(anyRunning);
        const suppressed = React.useRef(false);
        const arm = React.useRef(null);
        const hideTimer = React.useRef(null);

        const list = mode === 'phrase' ? PHRASES : WORDS;
        const cursor = mode === 'phrase' ? phraseCursor : wordCursor;
        const setCursor = mode === 'phrase' ? setPhraseCursor : setWordCursor;
        const cursorKey = mode === 'phrase' ? 'phraseCursor' : 'wordCursor';
        const index = cursor % list.length;
        const entry = list[index];
        const name = entry[0];
        const zh = entry[1];
        const en = mode === 'phrase' ? entry[2] : GLOSS_EN[name];
        const t = lang === 'en' ? EN : ZH;
        const gloss = lang === 'zh' ? zh : lang === 'en' ? (en || zh) : (en ? zh + ' · ' + en : zh);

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
            if (!visible || document.activeElement !== card.current) return;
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
        }, [visible, typed, revealed, mode, index]);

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
              h('span', { className: 'ww-progress' }, (index + 1) + ' / ' + list.length),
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
            h('div', { className: 'ww-trans' }, gloss),
            h('div', { className: 'ww-word' }, letters),
            h('div', { className: 'ww-hint' }, t('hint')),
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
