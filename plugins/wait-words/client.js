/** @local/dsh-wait-words: browser half. Self-contained, no network, no build step. */
window.__ModuleLoader__.load({
  id: '@local/dsh-wait-words',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'waitWords';
    const POPUP_DELAY_MS = 5000;
    const HIDE_LINGER_MS = 1500;
    const STORAGE_KEY = 'dsh-wait-words.progress';

    // Offline wordbook: [word, Chinese gloss].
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

    const EN = {
      title: 'Wait words', done: 'Session finished', hide: 'Hide',
      hint: 'Click the card, then type · Backspace erases · Enter clears · Tab reveals · Esc hides · Ctrl+Alt+V summons',
    };
    const ZH = {
      title: '等待时的单词卡', done: '会话已完成', hide: '隐藏',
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
      ".ww-close{border:0;background:transparent;color:inherit;cursor:pointer;font-size:18px;line-height:1;padding:0 2px}",
      ".ww-banner{margin-top:8px;padding:6px 8px;border-radius:8px;font-size:12px;background:var(--dsw-alias-interactive-bg-hover,#f2f3f5)}",
      ".ww-trans{min-height:36px;margin-top:10px;text-align:center;font-size:14px;line-height:1.5;color:var(--dsw-alias-label-secondary,#666)}",
      ".ww-word{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:12px 0}",
      ".ww-char{display:inline-flex;align-items:center;justify-content:center;width:20px;height:34px;border-bottom:2px solid var(--dsw-alias-border-l,#bbb);font:600 20px/1 ui-monospace,SFMono-Regular,Consolas,monospace}",
      ".ww-ok{color:var(--dsw-alias-state-success-primary,#238636);border-color:currentColor}",
      ".ww-reveal{color:var(--dsw-alias-label-secondary,#777)}",
      ".ww-cursor{animation:ww-blink 1s steps(1) infinite}",
      "@keyframes ww-blink{50%{border-color:transparent}}",
      ".ww-hint{margin-top:8px;text-align:center;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary,#888)}",
      "@media(max-width:520px){.ww-card{right:12px;bottom:12px;width:250px}}",
    ].join("");

    function identity(value) { return value; }

    function readCursor() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        return Number.isInteger(raw.cursor) && raw.cursor >= 0 ? raw.cursor % WORDS.length : 0;
      } catch (_) { return 0; }
    }

    function saveCursor(cursor) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ cursor })); } catch (_) {}
    }

    function makeCard(t) {
      return function WaitWordsCard(props) {
        const sessionState = props && typeof props.useSessions === "function"
          ? props.useSessions(identity)
          : { ids: [], byId: {} };
        const ids = Array.isArray(sessionState.ids) ? sessionState.ids : [];
        const byId = sessionState.byId || {};
        const anyRunning = ids.some((id) => {
          const row = byId[id];
          return !!(row && row.running && row.origin !== "subagent");
        });

        const [visible, setVisible] = React.useState(false);
        const [cursor, setCursor] = React.useState(readCursor);
        const [typed, setTyped] = React.useState(0);
        const [revealed, setRevealed] = React.useState(false);
        const [banner, setBanner] = React.useState("");
        const card = React.useRef(null);
        const visibleRef = React.useRef(visible);
        const runningRef = React.useRef(anyRunning);
        const prevRunning = React.useRef(anyRunning);
        const suppressed = React.useRef(false);
        const arm = React.useRef(null);
        const hideTimer = React.useRef(null);

        const index = cursor % WORDS.length;
        const name = WORDS[index][0];
        const trans = WORDS[index][1];

        React.useEffect(() => { visibleRef.current = visible; }, [visible]);
        React.useEffect(() => { runningRef.current = anyRunning; }, [anyRunning]);

        function clearTimers() {
          if (arm.current) { clearTimeout(arm.current); arm.current = null; }
          if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
        }

        function hide(doSuppress) {
          clearTimers();
          if (doSuppress) suppressed.current = true;
          setVisible(false); setBanner(""); setTyped(0); setRevealed(false);
        }

        function complete() {
          setTyped(0); setRevealed(false);
          setCursor((value) => { const next = (value + 1) % WORDS.length; saveCursor(next); return next; });
        }

        // Auto popup: arm on the idle -> running transition, close on the way back.
        React.useEffect(() => {
          if (!prevRunning.current && anyRunning) {
            suppressed.current = false;
            setBanner("");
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
              setBanner(t("done"));
              hideTimer.current = setTimeout(() => {
                hideTimer.current = null;
                setVisible(false); setBanner(""); setTyped(0); setRevealed(false);
              }, HIDE_LINGER_MS);
            }
          }
          prevRunning.current = anyRunning;
        }, [anyRunning]);

        React.useEffect(() => () => clearTimers(), []);

        // Physical-key shortcut: event.code survives macOS Option+V producing "√".
        React.useEffect(() => {
          function onSummon(event) {
            if (!event.ctrlKey || !event.altKey || event.code !== 'KeyV') return;
            event.preventDefault();
            if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
            suppressed.current = false;
            setBanner("");
            setVisible((value) => !value);
          }
          document.addEventListener("keydown", onSummon);
          return () => document.removeEventListener("keydown", onSummon);
        }, []);

        React.useEffect(() => {
          function onKey(event) {
            if (!visible || document.activeElement !== card.current) return;
            if (event.key === "Escape") { event.preventDefault(); hide(true); return; }
            if (event.key === "Tab") {
              event.preventDefault(); setRevealed((value) => !value); setTyped(0); return;
            }
            if (event.key === "Backspace" || event.key === "Delete") {
              event.preventDefault();
              if (revealed) setRevealed(false);
              setTyped((value) => Math.max(0, value - 1));
              return;
            }
            if (event.key === "Enter") {
              event.preventDefault(); setRevealed(false); setTyped(0); return;
            }
            if (event.key.length !== 1 || !/[a-zA-Z]/.test(event.key)) return;
            event.preventDefault();
            if (revealed) setRevealed(false);
            if (event.key.toLowerCase() === name[typed].toLowerCase()) {
              const next = typed + 1;
              if (next === name.length) complete(); else setTyped(next);
            } else { setTyped(0); }
          }
          document.addEventListener("keydown", onKey);
          return () => document.removeEventListener("keydown", onKey);
        }, [visible, typed, revealed, index]);

        const letters = name.split("").map((ch, i) => h("span", {
          key: i,
          className: "ww-char" +
            (i < typed ? " ww-ok" : "") +
            (revealed ? " ww-reveal" : "") +
            (i === typed && !revealed ? " ww-cursor" : ""),
        }, revealed || i < typed ? ch : ""));

        return h(React.Fragment, null,
          h("style", { id: "ww-styles" }, CSS),
          visible ? h("section", {
            className: "ww-card", tabIndex: 0, ref: card, "aria-label": t("title"),
            onMouseDown(event) {
              if (!event.target || !event.target.closest || !event.target.closest("button")) card.current.focus();
            },
          },
            h("div", { className: "ww-head" },
              h("span", { className: "ww-title" }, t("title")),
              h("span", { className: "ww-progress" }, (index + 1) + " / " + WORDS.length),
              h("button", {
                className: "ww-close", type: "button", "aria-label": t("hide"),
                onClick() { hide(true); },
              }, "×")),
            banner ? h("div", { className: "ww-banner", role: "status" }, banner) : null,
            h("div", { className: "ww-trans" }, trans),
            h("div", { className: "ww-word" }, letters),
            h("div", { className: "ww-hint" }, t("hint")),
          ) : null,
        );
      };
    }

    function apply(ctx) {
      try {
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), "wait-words: locale dictionaries");
      } catch (_) { /* locale service missing: labels fall back to keys */ }
      const t = ctx.locale && typeof ctx.locale.bind === "function"
        ? ctx.locale.bind(NS)
        : (key) => EN[key] || key;
      ctx.slots.inject("shell.overlay", () => ctx.slots.register(
        { name: "shell.overlay", id: "wait-words", order: 90001 },
        makeCard(t),
      ));
    }

    return { inject: ["slots", "locale"], apply };
  },
});

