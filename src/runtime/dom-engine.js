/**
 * src/runtime/dom-engine.js
 * Self-contained global client-side localization engine for Google Antigravity (v2.0 — 21 Locales + RTL + English).
 *
 * Architecture:
 *  - Lean initial memory footprint: boots with active locale pack (~200 KB) and streams any of the other 20 locales
 *    on-demand over the existing CDP channel via Runtime.addBinding (__AGZH_HOST_CALL__) in ~5ms, then caches in memory.
 *  - Dual WeakMap ledger restores original TextNodes and Element attributes with zero DOM attribute clutter.
 *  - Clean RTL support for Arabic (ar) and Persian (fa) with strict LTR isolation for code, terminals, and paths.
 */
(() => {
  const SKIP_ZONES = [
    'code',
    'pre',
    'kbd',
    'samp',
    'script',
    'style',
    'noscript',
    'textarea',
    'input',
    '[contenteditable="true"]',
    '.code-block',
    '.katex',
    '.monaco-editor',
    '.monaco-diff-editor',
    '.xterm',
    '.prose',
    '.markdown',
    '[data-markdown-root]',
    '[data-testid="markdown-code-block-preview"]',
    '[data-testid="terminal-surface"]',
    '[data-testid="terminal-tab-surface"]',
    '[data-testid="standalone-terminal-view"]',
    '[data-testid="user-message-content"]',
    '[data-testid="transcript-line-text"]',
    '[data-testid="tab-file-tree-sidebar"]',
    '[data-testid="breadcrumb-segment"]',
    '[data-testid="file-title-name"]',
    '[data-testid="branch-pill-label"]',
    '[data-testid="branch-option"]',
    '[data-testid="conversation-navigator-turn"]',
    '[data-testid="conversation-list-sidebar"] a[href^="/c/"]',
    '[data-sidebar-row-id]',
    '[data-agzh-ui="1"]'
  ].join(', ');

  const LOCALIZED_ATTRS = ['title', 'placeholder', 'aria-label', 'aria-placeholder', 'data-placeholder'];

  const INPUT_SKIP_PARENTS = [
    '.monaco-editor',
    '.monaco-diff-editor',
    '.xterm',
    '[data-markdown-root]',
    '[data-testid="user-message-content"]',
    '[data-testid="terminal-surface"]',
    '[data-agzh-ui="1"]'
  ].join(', ');

  const FIXED_TERMS = new Set([
    'Antigravity',
    'Antigravity IDE',
    'Antigravity - Insiders',
    'Google Antigravity',
    'Google',
    'Google Cloud',
    'Google Drive',
    'Google Docs',
    'Google Sheets',
    'Google Slides',
    'Google Chat',
    'Google AI Pro',
    'Google AI Ultra',
    'Gemini',
    'Claude',
    'GitHub',
    'VS Code',
    'SSH',
    'WSL',
    'JSON',
    'HTML',
    'PDF',
    'CSV',
    'Markdown',
    'LaTeX',
    'Enter',
    'Shift+Enter',
    'Cmd+Enter',
    'Ctrl+Enter',
    'Esc'
  ]);

  const EN_UI_CONTROLS = Object.freeze({
    cardTitle: 'Interface Language & Controls',
    langLabel: 'Display Language',
    langDesc: 'Switch instantaneously across 21 global languages or original English without restarting (shortcut ⌥⇧L / Alt+Shift+L).',
    termsLabel: 'Preserve Developer Terms',
    termsDesc: 'Keep core technical terms (Agent, Subagent, Skill, MCP, Worktree, Artifact, Hook) in English.',
    pillLabel: 'Floating Quick Capsule',
    pillDesc: 'Show a compact draggable language capsule in the bottom-right corner (shortcut ⌥⇧B / Alt+Shift+B).',
    searchLangPlaceholder: 'Search 22 languages (e.g. 日本語, ar, de)...',
    restoreEnglishBtn: 'Original EN',
    scanBtn: 'Copy Untranslated Strings',
    scanCopied: 'Copied {n} untranslated strings',
    scanEmpty: 'All visible strings on this page are localized',
    hidePillMenu: 'Hide Floating Capsule (⌥⇧B / Alt+Shift+B)',
    toastSwitched: 'Language: {name}',
    toastLoading: 'Loading language pack: {name}...',
    toastTermsOn: 'Developer terms: preserved in English',
    toastTermsOff: 'Developer terms: fully localized',
    toastPillHidden: 'Floating capsule hidden (press ⌥⇧B to restore)',
    toastPillShown: 'Floating capsule visible'
  });

  const RTL_STYLE_CSS = `
    html[data-agzh-dir="rtl"] code,
    html[data-agzh-dir="rtl"] pre,
    html[data-agzh-dir="rtl"] kbd,
    html[data-agzh-dir="rtl"] samp,
    html[data-agzh-dir="rtl"] .code-block,
    html[data-agzh-dir="rtl"] .katex,
    html[data-agzh-dir="rtl"] .monaco-editor,
    html[data-agzh-dir="rtl"] .monaco-diff-editor,
    html[data-agzh-dir="rtl"] .xterm,
    html[data-agzh-dir="rtl"] [data-testid="markdown-code-block-preview"],
    html[data-agzh-dir="rtl"] [data-testid="terminal-surface"],
    html[data-agzh-dir="rtl"] [data-testid="terminal-tab-surface"],
    html[data-agzh-dir="rtl"] [data-testid="standalone-terminal-view"],
    html[data-agzh-dir="rtl"] [data-testid="tab-file-tree-sidebar"],
    html[data-agzh-dir="rtl"] [data-testid="breadcrumb-segment"],
    html[data-agzh-dir="rtl"] [data-testid="file-title-name"],
    html[data-agzh-dir="rtl"] [data-testid="branch-pill-label"],
    html[data-agzh-dir="rtl"] [data-testid="branch-option"],
    html[data-agzh-dir="rtl"] input[type="url"],
    html[data-agzh-dir="rtl"] input[type="email"] {
      direction: ltr !important;
      unicode-bidi: isolate;
    }
  `;

  const MODEL_NAME_PATTERN = /^(?:Gemini|Claude|GPT|Llama|Qwen|DeepSeek|Gemma)\b/i;
  const LATIN_CHAR_PATTERN = /[A-Za-z]/;
  const CJK_CHAR_PATTERN = /[\u3400-\u9fff]/;
  const SIMPLE_WORDS_PATTERN = /^\s*[A-Za-z][A-Za-z\s/-]*\s*$/;

  const STORAGE_PREFS_KEY = 'agzh:prefs:v1';
  const STORAGE_POS_KEY = 'agzh:capsule-pos:v1';
  const STORAGE_LAST_LOCALE_KEY = 'agzh:last-zh:v1';
  const BUS_CHANNEL_NAME = 'agzh:sync-bus';

  const UNIT_ALIASES = {
    s: 's', sec: 's', secs: 's', second: 's', seconds: 's',
    m: 'm', min: 'm', mins: 'm', minute: 'm', minutes: 'm',
    h: 'h', hr: 'h', hrs: 'h', hour: 'h', hours: 'h',
    d: 'd', day: 'd', days: 'd',
    w: 'w', wk: 'w', mo: 'mo', y: 'y', yr: 'y'
  };

  function normalizeKey(s) {
    return String(s || '')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/\u2026/g, '...')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function fillTemplate(tpl, map) {
    if (!tpl) return null;
    return String(tpl).replace(/\{(\w+)\}/g, (_, k) => (map[k] !== undefined ? String(map[k]) : ''));
  }

  function formatSpan(raw, units, spanSeparator) {
    const u = units || { d: 'd', h: 'h', m: 'm', s: 's' };
    const sep = typeof spanSeparator === 'string' ? spanSeparator : ' ';
    const text = String(raw || '').trim();
    if (text === '<1m' || text === '< 1m') return u.underMin || '<1m';

    const tokenRe = /(\d+)\s*(days?|d|hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)\b/gi;
    const parts = [];
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      const alias = UNIT_ALIASES[match[2].toLowerCase()] || match[2].toLowerCase();
      const unitStr = u[alias] || match[2];
      const innerJoin = sep === '' || u._tightUnit === true ? '' : ' ';
      parts.push(`${match[1]}${innerJoin}${unitStr}`);
    }
    if (parts.length > 0) return parts.join(sep);

    return text
      .replace(/(\d+)\s*(?:days?|d)\b/gi, `$1${sep === '' ? '' : ' '}${u.d || 'd'}`)
      .replace(/(\d+)\s*(?:hours?|hrs?|h)\b/gi, `$1${sep === '' ? '' : ' '}${u.h || 'h'}`)
      .replace(/(\d+)\s*(?:minutes?|mins?|m)\b/gi, `$1${sep === '' ? '' : ' '}${u.m || 'm'}`)
      .replace(/(\d+)\s*(?:seconds?|secs?|s)\b/gi, `$1${sep === '' ? '' : ' '}${u.s || 's'}`)
      .replace(/\s+/g, ' ')
      .trim();
  }

  function applyDynamicTemplates(text, rules, table, lowerTable, spanSeparator) {
    if (!rules || typeof rules !== 'object') return null;
    const units = rules.units || {};
    const periods = rules.periods || {};
    const scopes = rules.scopeNouns || {};
    const mapCat = (raw) => table[raw] || lowerTable[String(raw || '').toLowerCase()] || raw;
    let m;

    // 1. Greetings & Home
    if ((m = text.match(/^(?:Hi|Hey)\s+([^,!]+),\s*(?:what do you want to (?:build|get done)|what should we build) today\?$/i)) && m[1].toLowerCase() !== 'there') {
      return fillTemplate(rules.greetingNamed, { name: m[1].trim() });
    }
    if (/^(?:Hi|Hey)(?:\s+there)?,?\s*(?:what do you want to (?:build|get done)|what should we build) today\?$/i.test(text)) {
      return rules.greetingAnon || null;
    }
    if ((m = text.match(/^Good to see you,\s*([^.!]+)[.!]\s*What's next\?$/i))) {
      return fillTemplate(rules.goodToSeeNamed, { name: m[1].trim() });
    }
    if (/^Good to see you[.!]\s*What's next\?$/i.test(text)) {
      return rules.goodToSeeAnon || null;
    }
    if ((m = text.match(/^Welcome back,\s*([^.!]+)[.!]\s*Where should we pick up\?$/i))) {
      return fillTemplate(rules.welcomeBackNamed, { name: m[1].trim() });
    }
    if (/^Welcome back[.!]\s*Where should we pick up\?$/i.test(text)) {
      return rules.welcomeBackAnon || null;
    }
    if ((m = text.match(/^Welcome to\s+([^!]+)!$/i)) && m[1].length <= 40) {
      return fillTemplate(rules.welcomeToApp, { app: m[1].trim() });
    }

    // 2. Project / Workspace Settings Dynamic Subtitles & Dialogs
    if ((m = text.match(/^Manage\s+(project|workspace)\s+(folders|resources),\s*agent settings,\s*and permissions\.?$/i))) {
      return fillTemplate(rules.manageScopeFull, {
        scope: scopes[m[1].toLowerCase()] || m[1],
        kind: scopes[m[2].toLowerCase()] || m[2]
      });
    }
    if ((m = text.match(/^Manage\s+(project|workspace)\s+(folders|resources)\s+and settings\.?$/i))) {
      return fillTemplate(rules.manageScopeSettings, {
        scope: scopes[m[1].toLowerCase()] || m[1],
        kind: scopes[m[2].toLowerCase()] || m[2]
      });
    }
    if ((m = text.match(/^Agent settings and permissions for conversations outside of\s+(projects|workspaces)\.?$/i))) {
      return fillTemplate(rules.outsideScopeAgentSettings, { scope: scopes[m[1].toLowerCase()] || m[1] });
    }
    if ((m = text.match(/^Settings for conversations outside of\s+(projects|workspaces)\.?$/i))) {
      return fillTemplate(rules.outsideScopeSettings, { scope: scopes[m[1].toLowerCase()] || m[1] });
    }
    if ((m = text.match(/^Manage\s+(.+?)\s+app settings\.?$/i)) && m[1].length <= 36) {
      return fillTemplate(rules.manageAppSettings, { app: m[1].trim() });
    }
    if ((m = text.match(/^Edit\s+(project|workspace)\s+name$/i))) {
      return fillTemplate(rules.editScopeName, { scope: scopes[m[1].toLowerCase()] || m[1] });
    }
    if ((m = text.match(/^Duplicate\s+(project|workspace)\s+name$/i))) {
      return fillTemplate(rules.duplicateScopeName, { scope: scopes[m[1].toLowerCase()] || m[1] });
    }
    if ((m = text.match(/^Remove this conversation from its\s+(project|workspace)\?$/i))) {
      return fillTemplate(rules.removeConvFromScope, { scope: scopes[m[1].toLowerCase()] || m[1] });
    }
    if ((m = text.match(/^Move this conversation to\s+"(.+)"\?$/i))) {
      return fillTemplate(rules.moveConvToTarget, { target: m[1] });
    }

    // 3. Customizations & Token Budget Breakdowns
    if ((m = text.match(/^Show\s+(\d+)\s+breakdowns?$/i))) {
      return fillTemplate(rules.showBreakdowns, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+demoted$/i))) {
      return fillTemplate(rules.demotedCount, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+excluded$/i))) {
      return fillTemplate(rules.excludedCount, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+rules?\s+exceeded the rules budget and (?:was|were) demoted from full inline content to a file-path pointer\.?$/i))) {
      return fillTemplate(rules.rulesBudgetDemotedSummary, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+items?\s+in\s+(.+?)\s+exceeded the customization budget and (?:was|were) excluded from context\.?$/i))) {
      return fillTemplate(rules.customBudgetExcludedSummary, { n: m[1], cat: mapCat(m[2].trim()) });
    }
    if ((m = text.match(/^Exceeded the rules token budget\.\s*Full rule content \(([\d,]+)\s*tokens?\) was replaced with a lightweight file-path pointer in context\.?$/i))) {
      return fillTemplate(rules.ruleDemotedDetail, { n: m[1] });
    }
    if ((m = text.match(/^Exceeded the customization token budget \(([\d,]+)\s*tokens?\) and was excluded from context\.?$/i))) {
      return fillTemplate(rules.customExcludedDetail, { n: m[1] });
    }
    if ((m = text.match(/^All tools in this MCP server \(([\d,]+)\s*tokens?\) exceeded the customization budget and were excluded from context\.?$/i))) {
      return fillTemplate(rules.mcpAllExcludedDetail, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+tools?\s+in this MCP server \(([\d,]+)\s*tokens?\) exceeded the customization budget and were excluded from context\.?$/i))) {
      return fillTemplate(rules.mcpSomeExcludedDetail, { a: m[1], b: m[2] });
    }
    if ((m = text.match(/^([A-Za-z][A-Za-z0-9 _/-]{1,36}):\s*([\d,]+)\s*tokens?$/i))) {
      return fillTemplate(rules.tokenBreakdown, { category: mapCat(m[1].trim()), count: m[2] });
    }
    if ((m = text.match(/^(\d+)\s+customizations?\s+failed to load$/i))) {
      return fillTemplate(rules.customLoadFailedCount, { n: m[1] });
    }
    if ((m = text.match(/^(\d+)\s+MCP servers?\s+failed to start$/i))) {
      return fillTemplate(rules.mcpFailedStartCount, { n: m[1] });
    }

    // 4. Time, Quotas & Durations
    if ((m = text.match(/^(\d+(?:\.\d+)?)%\s*left$/i))) {
      return fillTemplate(rules.percentLeft, { n: m[1] });
    }
    if ((m = text.match(/^((?:\d+\s*[dhms]\s*)+)left$/i))) {
      return fillTemplate(rules.spanLeft, { span: formatSpan(m[1], units, spanSeparator) });
    }
    if (/^just now$/i.test(text)) return rules.justNow || null;

    if ((m = text.match(/^(\d+)\s*(s|sec|secs|second|seconds|m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days|w|wk|mo|y|yr)\s+ago$/i))) {
      const key = UNIT_ALIASES[m[2].toLowerCase()] || 'm';
      return fillTemplate(rules.timeAgo, { n: m[1], unit: units[key] || m[2] });
    }
    if ((m = text.match(/^Resets in\s+(.+)$/i))) {
      return fillTemplate(rules.resetsIn, { span: formatSpan(m[1], units, spanSeparator) });
    }
    if ((m = text.match(/^(\d+)\s*([smhd])\s+limit,\s*resets in\s+(.+)$/i))) {
      const key = UNIT_ALIASES[m[2].toLowerCase()] || m[2];
      return fillTemplate(rules.windowLimitResets, {
        n: m[1],
        unit: units[key] || m[2],
        span: formatSpan(m[3], units, spanSeparator)
      });
    }
    if ((m = text.match(/^(Daily|Weekly|Monthly)\s+limit,\s*resets in\s+(.+)$/i))) {
      return fillTemplate(rules.periodLimitResets, {
        period: periods[m[1].toLowerCase()] || m[1],
        span: formatSpan(m[2], units, spanSeparator)
      });
    }
    if ((m = text.match(/^Thinking for\s+(\d+)s$/i))) return fillTemplate(rules.thinkingSeconds, { n: m[1] });
    if ((m = text.match(/^Thought for\s+(\d+)s$/i))) return fillTemplate(rules.thoughtSeconds, { n: m[1] });
    if ((m = text.match(/^Still thinking,\s*(\d+)\s*seconds?$/i))) return fillTemplate(rules.stillThinkingSeconds, { n: m[1] });
    if ((m = text.match(/^Using browser\s*\((\d+)s\)$/i))) return fillTemplate(rules.usingBrowserSeconds, { n: m[1] });
    if ((m = text.match(/^Worked for\s+(.+)$/i))) return fillTemplate(rules.workedFor, { span: formatSpan(m[1], units, spanSeparator) });
    if ((m = text.match(/^Running for\s+(.+)$/i))) return fillTemplate(rules.runningFor, { span: formatSpan(m[1], units, spanSeparator) });
    if ((m = text.match(/^Up\s+(\d+\s*[dhms].*)$/i))) return fillTemplate(rules.upFor, { span: formatSpan(m[1], units, spanSeparator) });
    if ((m = text.match(/^Every\s+(\d+)\s+minutes?(.*)$/i))) return fillTemplate(rules.everyNMinutes, { n: m[1], suffix: m[2] || '' });
    if ((m = text.match(/^Every\s+(\d+)\s+hours?(.*)$/i))) return fillTemplate(rules.everyNHours, { n: m[1], suffix: m[2] || '' });
    if ((m = text.match(/^Daily at\s+(.+)$/i))) return fillTemplate(rules.dailyAt, { time: m[1] });
    if ((m = text.match(/^Tomorrow\s+(\d.+)$/i))) return fillTemplate(rules.tomorrowAt, { time: m[1] });

    // 5. Counts, Sidebar & Progress
    if ((m = text.match(/^(\d+)\s+files?\s+changed$/i))) return fillTemplate(rules.filesChanged, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+files?\s+with\s+changes$/i))) return fillTemplate(rules.filesWithChanges, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+lines?\s+added,\s*(\d+)\s+lines?\s+removed$/i))) return fillTemplate(rules.linesAddedRemoved, { a: m[1], b: m[2] });
    if ((m = text.match(/^(\d+)\s+tools?$/i))) return fillTemplate(rules.toolsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+tools?\s+excluded$/i))) return fillTemplate(rules.toolsExcluded, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+tools?\s+enabled$/i))) return fillTemplate(rules.toolsEnabled, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+tools?\s+disabled$/i))) return fillTemplate(rules.toolsDisabled, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+active\s+conversations?$/i))) return fillTemplate(rules.activeConversations, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+pinned\s+conversations?$/i))) return fillTemplate(rules.pinnedConversations, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+projects?$/i))) return fillTemplate(rules.projectsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+hidden\s+hosts?$/i))) return fillTemplate(rules.hiddenHostsCount, { n: m[1] });
    if ((m = text.match(/^See all\s*\((\d+)\)$/i))) return fillTemplate(rules.seeAllCount, { n: m[1] });
    if ((m = text.match(/^Show\s+(\d+)\s+More$/i))) return fillTemplate(rules.showMoreCount, { n: m[1] });
    if ((m = text.match(/^See\s+(\d+)\s+more$/i))) return fillTemplate(rules.seeMoreCount, { n: m[1] });
    if ((m = text.match(/^\+(\d+)\s+more\s*\(Show all\)$/i))) return fillTemplate(rules.plusMoreShowAll, { n: m[1] });
    if ((m = text.match(/^Show in Sidebar\s*\((\d+)\/(\d+)\)$/i))) return fillTemplate(rules.showInSidebarCount, { a: m[1], b: m[2] });
    if ((m = text.match(/^Sort and filter conversations\s*\((\d+)\s+active\)$/i))) return fillTemplate(rules.sortFilterActive, { n: m[1] });
    if ((m = text.match(/^Show\s+(\d+)\s+more\s+subagents?$/i))) return fillTemplate(rules.showMoreSubagents, { n: m[1] });
    if ((m = text.match(/^(\d+)\/(\d+)\s+steps?$/i))) return fillTemplate(rules.stepsProgress, { a: m[1], b: m[2] });
    if ((m = text.match(/^Plan,\s*(\d+)\s+of\s+(\d+)\s+steps?\s+done$/i))) return fillTemplate(rules.planStepsDone, { a: m[1], b: m[2] });
    if ((m = text.match(/^(\d+)\s+of\s+(\d+)\s+steps?\s+done$/i))) return fillTemplate(rules.stepsDoneCount, { a: m[1], b: m[2] });
    if ((m = text.match(/^Step\s+(\d+)\s+of\s+(\d+)$/i))) return fillTemplate(rules.stepXOfY, { a: m[1], b: m[2] });
    if ((m = text.match(/^Turn\s+(\d+)\s+of\s+(\d+)$/i))) return fillTemplate(rules.turnXOfY, { a: m[1], b: m[2] });
    if ((m = text.match(/^Turn\s+(\d+)$/i))) return fillTemplate(rules.turnN, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+turns?$/i))) return fillTemplate(rules.turnsCount, { n: m[1] });
    if ((m = text.match(/^Question\s+(\d+)\s+of\s+(\d+)$/i))) return fillTemplate(rules.questionXOfY, { a: m[1], b: m[2] });
    if ((m = text.match(/^(\d+)\s+questions?$/i))) return fillTemplate(rules.questionsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+failed$/i))) return fillTemplate(rules.failedCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+skipped$/i))) return fillTemplate(rules.skippedCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+blocked$/i))) return fillTemplate(rules.blockedCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+tasks?$/i))) return fillTemplate(rules.tasksCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+files?$/i))) return fillTemplate(rules.filesCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+tasks?\s+running$/i))) return fillTemplate(rules.tasksRunning, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+subagents?\s+running$/i))) return fillTemplate(rules.subagentsRunning, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+subagents\/tasks\s+running$/i))) return fillTemplate(rules.mixedRunning, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+subagents?\s+blocked$/i))) return fillTemplate(rules.subagentsBlocked, { n: m[1] });
    if ((m = text.match(/^Waiting for\s+(\d+)\s+timers?$/i))) return fillTemplate(rules.waitingTimers, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+needing your input$/i))) return fillTemplate(rules.needingInput, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+waiting on you$/i))) return fillTemplate(rules.waitingOnYouCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+browser\s+steps?$/i))) return fillTemplate(rules.browserStepsCount, { n: m[1] });
    if ((m = text.match(/^Showing latest\s+(\d+)\s+browser\s+steps?$/i))) return fillTemplate(rules.latestBrowserSteps, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+models?\s+selected$/i))) return fillTemplate(rules.modelsSelected, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+accounts?$/i))) return fillTemplate(rules.accountsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+attachment(?:\(s\)|s)?$/i))) return fillTemplate(rules.attachmentsCount, { n: m[1] });
    if ((m = text.match(/^\+(\d+)\s+attachments?$/i))) return fillTemplate(rules.plusAttachments, { n: m[1] });
    if ((m = text.match(/^(\d+)\s*\/\s*(\d+)\s+rows?$/i))) return fillTemplate(rules.rowsRatio, { a: m[1], b: m[2] });
    if ((m = text.match(/^(\d+)\s+rows?$/i))) return fillTemplate(rules.rowsCount, { n: m[1] });
    if ((m = text.match(/^(Explored|Edited|Ran|Read)\s+(\d+)\s+(files?|commands?|artifacts?)$/i))) {
      const v = rules.stepVerbs?.[m[1].toLowerCase()] || m[1];
      const nk = m[3].toLowerCase().startsWith('file') ? 'file' : m[3].toLowerCase().startsWith('command') ? 'command' : 'artifact';
      const n = rules.stepNouns?.[nk] || m[3];
      return `${v} ${m[2]} ${n}`;
    }

    // 6. Version, Account, Search & Action Labels
    if ((m = text.match(/^Version\s+([\dA-Za-z._-]+)$/i))) return fillTemplate(rules.versionNum, { v: m[1] });
    if ((m = text.match(/^Web app:\s*(.+)$/i))) return fillTemplate(rules.webAppVer, { v: m[1].trim() });
    if ((m = text.match(/^Language server:\s*(.+)$/i))) return fillTemplate(rules.langServerVer, { v: m[1].trim() });
    if ((m = text.match(/^Release channel:\s*(.+)$/i))) return fillTemplate(rules.releaseChannelVer, { v: m[1].trim() });
    if ((m = text.match(/^Your plan:\s*(.+)$/i))) return fillTemplate(rules.yourPlan, { plan: m[1].trim() });
    if ((m = text.match(/^Signed in as\s+(.+)$/i))) return fillTemplate(rules.signedInAs, { user: m[1].trim() });
    if ((m = text.match(/^No settings match\s+[“"]?(.+?)[”"]?\.?$/i))) return fillTemplate(rules.noSettingsMatch, { q: m[1] });
    if ((m = text.match(/^No messages matching\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noMessagesMatch, { q: m[1] });
    if ((m = text.match(/^No sites match\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noSitesMatch, { q: m[1] });
    if ((m = text.match(/^No plugins found for\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noPluginsFoundFor, { q: m[1] });
    if ((m = text.match(/^No MCP servers found for\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noMcpFoundFor, { q: m[1] });
    if ((m = text.match(/^No apps found for\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noAppsFoundFor, { q: m[1] });
    if ((m = text.match(/^No matching languages for\s+[“"](.+?)[”"]\.?$/i))) return fillTemplate(rules.noLangsMatch, { q: m[1] });
    if ((m = text.match(/^Search for\s+[“"](.+?)[”"]\s+in the Marketplace$/i))) return fillTemplate(rules.searchMarketplaceFor, { q: m[1] });
    if ((m = text.match(/^Searched for\s+[“"](.+?)[”"]$/i))) return fillTemplate(rules.searchedFor, { q: m[1] });
    if ((m = text.match(/^Searched for files:\s*(.+)$/i))) return fillTemplate(rules.searchedFiles, { q: m[1].trim() });
    if ((m = text.match(/^Code search:\s*[“"](.+?)[”"]$/i))) return fillTemplate(rules.codeSearchQuery, { q: m[1] });
    if ((m = text.match(/^Listed directory\s+(.+)$/i))) return fillTemplate(rules.listedDir, { q: m[1].trim() });
    if ((m = text.match(/^Opened browser:\s*(.+)$/i))) return fillTemplate(rules.openedBrowserUrl, { q: m[1].trim() });
    if ((m = text.match(/^Read URL:\s*(.+)$/i))) return fillTemplate(rules.readUrl, { q: m[1].trim() });
    if ((m = text.match(/^Searched web:\s*[“"](.+?)[”"]$/i))) return fillTemplate(rules.searchedWeb, { q: m[1] });
    if ((m = text.match(/^Invoked subagent:\s*(.+)$/i))) return fillTemplate(rules.invokedSubagent, { q: m[1].trim() });
    if ((m = text.match(/^Open Subagent:\s*(.+)$/i))) return fillTemplate(rules.openSubagent, { q: m[1].trim() });
    if ((m = text.match(/^Used tool:\s*(.+)$/i))) return fillTemplate(rules.usedTool, { q: m[1].trim() });
    if ((m = text.match(/^See more in\s+(.+)$/i)) && m[1].length <= 48) return fillTemplate(rules.seeMoreIn, { target: mapCat(m[1].trim()) });
    if ((m = text.match(/^See less in\s+(.+)$/i)) && m[1].length <= 48) return fillTemplate(rules.seeLessIn, { target: mapCat(m[1].trim()) });
    if ((m = text.match(/^Details for\s+(.+)$/i)) && m[1].length <= 48) return fillTemplate(rules.detailsFor, { target: m[1].trim() });
    if ((m = text.match(/^More actions for\s+(.+)$/i)) && m[1].length <= 48) return fillTemplate(rules.moreActionsFor, { target: m[1].trim() });
    if ((m = text.match(/^More options for\s+(.+)$/i)) && m[1].length <= 48) return fillTemplate(rules.moreOptionsFor, { target: m[1].trim() });
    if ((m = text.match(/^Install\s+(.+)$/i)) && m[1].length <= 42) return fillTemplate(rules.installTarget, { target: m[1].trim() });
    if ((m = text.match(/^Sign in to\s+(.+)$/i)) && m[1].length <= 42) return fillTemplate(rules.signInTarget, { target: m[1].trim() });
    if ((m = text.match(/^Reconnect\s+(.+)$/i)) && m[1].length <= 42) return fillTemplate(rules.reconnectTarget, { target: m[1].trim() });
    if ((m = text.match(/^Disconnect\s+(.+)$/i)) && m[1].length <= 42) return fillTemplate(rules.disconnectTarget, { target: m[1].trim() });
    if ((m = text.match(/^Configure\s+(.+)$/i)) && m[1].length <= 42 && !m[1].includes(',')) return fillTemplate(rules.configureTarget, { target: mapCat(m[1].trim()) });
    if ((m = text.match(/^Toggle\s+(.+)$/i)) && m[1].length <= 42) return fillTemplate(rules.toggleTarget, { target: mapCat(m[1].trim()) });
    if ((m = text.match(/^Save rule to always allow\s+(.+)\?$/i))) return fillTemplate(rules.alwaysAllowRulePrompt, { target: m[1].trim() });
    if ((m = text.match(/^Allow\s+(.+)\?$/i)) && m[1].length <= 60) return fillTemplate(rules.allowTargetPrompt, { target: m[1].trim() });

    if ((m = text.match(/^(\d+)\s+archived\s+conversations?$/i))) return fillTemplate(rules.archivedConvs, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+comments?$/i))) return fillTemplate(rules.commentsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+repl(?:y|ies)$/i))) return fillTemplate(rules.repliesCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+subagents?$/i))) return fillTemplate(rules.subagentsCount, { n: m[1] });
    if ((m = text.match(/^(\d+)\s+background\s+tasks?$/i))) return fillTemplate(rules.bgTasksCount, { n: m[1] });
    if ((m = text.match(/^Show\s+(\d+)\s+earlier\s+steps?$/i))) return fillTemplate(rules.showEarlierSteps, { n: m[1] });
    return null;
  }

  function buildEffectiveTable(pack, glossary, localeId, preserveDevTerms) {
    if (!pack || localeId === 'en') return Object.create(null);
    const out = Object.assign(Object.create(null), pack.entries || {});
    if (preserveDevTerms && glossary) {
      for (const word of glossary.keepExact || []) delete out[word];
      const rules = glossary.replacements?.[localeId] || [];
      if (rules.length > 0) {
        const isCjk = localeId === 'zh-CN' || localeId === 'zh-TW';
        for (const [k, val] of Object.entries(out)) {
          let next = val;
          for (const r of rules) {
            if (r.from && r.to && next.includes(r.from)) next = next.split(r.from).join(r.to);
          }
          if (isCjk) {
            next = next
              .replace(/([\u4e00-\u9fff])([A-Za-z])/g, '$1 $2')
              .replace(/([A-Za-z])([\u4e00-\u9fff])/g, '$1 $2');
          }
          out[k] = next;
        }
      }
    }
    for (const [uk, uv] of Object.entries(pack.userOverrides || {})) {
      if (uk && !uk.startsWith('_') && typeof uv === 'string' && uv.trim()) out[uk] = uv;
    }
    return out;
  }

  const LEDGER = (window.__AGZH_STORE__ = window.__AGZH_STORE__ || {
    texts: new WeakMap(),
    attrs: new WeakMap(),
    origDirCaptured: false,
    origDir: null
  });

  window.__AGZH_BOOT__ = function bootEngine(bootData) {
    if (!bootData || typeof bootData !== 'object') return;
    if (window.__AGZH__ && window.__AGZH__.stamp === bootData.stamp) return;
    window.__AGZH__?.disposeListeners?.();

    const { stamp, glossary = {} } = bootData;
    const packs = Object.assign(Object.create(null), bootData.packs || {});
    const locales = (bootData.locales && bootData.locales.length > 0
      ? bootData.locales
      : [
          { id: 'zh-CN', label: '简体中文', englishName: 'Simplified Chinese', shortLabel: '简', dir: 'ltr' },
          { id: 'zh-TW', label: '繁體中文', englishName: 'Traditional Chinese', shortLabel: '繁', dir: 'ltr' },
          { id: 'en', label: 'English', englishName: 'English', shortLabel: 'EN', dir: 'ltr' }
        ]
    ).map((item) =>
      item.id === 'en'
        ? { ...item, label: 'English', englishName: 'English', shortLabel: 'EN', dir: 'ltr' }
        : { dir: 'ltr', englishName: item.label, ...item }
    );

    const localeMap = new Map(locales.map((l) => [l.id, l]));

    const readStoredPrefs = () => {
      try {
        const raw = localStorage.getItem(STORAGE_PREFS_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    };

    const callHostBridge = (payload) => {
      if (typeof window.__AGZH_HOST_CALL__ !== 'function') return false;
      try {
        window.__AGZH_HOST_CALL__(JSON.stringify(payload));
        return true;
      } catch {
        return false;
      }
    };

    let state = Object.assign(
      { locale: 'zh-CN', preserveDevTerms: false, showCapsule: true, hotkeys: true },
      bootData.initialPrefs || {},
      readStoredPrefs() || {}
    );
    if (!localeMap.has(state.locale)) {
      state.locale = bootData.initialPrefs?.locale || 'zh-CN';
    }

    let activeTable = Object.create(null);
    let normIndex = Object.create(null);
    let lowerIndex = Object.create(null);
    let activeMeta = {};
    let activeKeep = new Set(FIXED_TERMS);
    let renderEpoch = LEDGER.epoch || 0;

    const skipMemo = new WeakMap();
    const dirtyQueue = new Set();
    const unseenEnglish = new Set();
    let domObserver = null;
    let keyListener = null;
    let pointerListener = null;
    let syncBus = null;
    let rafToken = 0;
    let timerToken = 0;
    let toastTimer = 0;

    function getLocaleMetaInfo(locId) {
      return localeMap.get(locId) || { id: locId, label: locId, englishName: locId, shortLabel: String(locId || 'EN').slice(0, 2).toUpperCase(), dir: 'ltr' };
    }

    function applyDirection(locId) {
      const docEl = document.documentElement;
      if (!docEl || typeof docEl.setAttribute !== 'function') return;
      if (!LEDGER.origDirCaptured) {
        LEDGER.origDir = docEl.getAttribute('dir');
        LEDGER.origDirCaptured = true;
      }
      const dir = locId === 'en' ? 'ltr' : packs[locId]?.meta?.dir || getLocaleMetaInfo(locId).dir || 'ltr';
      const existingStyle = typeof document.getElementById === 'function' ? document.getElementById('agzh-rtl-style') : null;

      if (dir === 'rtl') {
        docEl.setAttribute('data-agzh-dir', 'rtl');
        docEl.setAttribute('dir', 'rtl');
        if (!existingStyle && typeof document.createElement === 'function') {
          const styleEl = document.createElement('style');
          styleEl.id = 'agzh-rtl-style';
          styleEl.setAttribute('data-agzh-ui', '1');
          styleEl.textContent = RTL_STYLE_CSS;
          const targetParent = document.head || docEl;
          targetParent.appendChild(styleEl);
        }
      } else {
        existingStyle?.remove?.();
        if (typeof docEl.removeAttribute === 'function') docEl.removeAttribute('data-agzh-dir');
        if (LEDGER.origDir !== null) docEl.setAttribute('dir', LEDGER.origDir);
        else if (typeof docEl.removeAttribute === 'function') docEl.removeAttribute('dir');
      }
    }

    function recomputeActiveDictionary() {
      LEDGER.epoch = ++renderEpoch;
      const loc = state.locale;
      const pack = loc === 'en' ? null : packs[loc] || null;
      activeMeta = pack?.meta || {};
      activeTable = buildEffectiveTable(pack, glossary, loc, state.preserveDevTerms);
      normIndex = Object.create(null);
      lowerIndex = Object.create(null);
      for (const [k, v] of Object.entries(activeTable)) {
        const nk = normalizeKey(k);
        if (nk && normIndex[nk] === undefined) normIndex[nk] = v;
        if (nk.includes(' ') && nk.length >= 4 && nk.length <= 1200) {
          const low = nk.toLowerCase();
          if (lowerIndex[low] === undefined) lowerIndex[low] = v;
        }
      }
      activeKeep = new Set([
        ...FIXED_TERMS,
        ...(state.preserveDevTerms && Array.isArray(glossary.keepExact) ? glossary.keepExact : [])
      ]);
      applyDirection(loc);
    }

    function isSkippedNode(el) {
      if (!el || el.nodeType !== 1) return true;
      if (skipMemo.get(el) === true) return true;
      if (el.closest(SKIP_ZONES)) {
        if (el.isConnected) skipMemo.set(el, true);
        return true;
      }
      return false;
    }

    function lookupTranslation(raw, el) {
      if (!raw || state.locale === 'en') return null;
      const trimmed = raw.trim();
      if (!trimmed || activeKeep.has(trimmed) || MODEL_NAME_PATTERN.test(trimmed)) return null;

      const norm = normalizeKey(trimmed);
      let mapped = activeTable[trimmed] ?? activeTable[norm] ?? normIndex[norm];
      if (typeof mapped !== 'string' && norm.includes(' ') && norm.length >= 4 && norm.length <= 1200) {
        mapped = lowerIndex[norm.toLowerCase()];
      }

      const ctxRule = activeMeta.contextRules?.[trimmed];
      if (Array.isArray(ctxRule) && el?.closest) {
        for (const item of ctxRule) {
          if (item.selector && el.closest(item.selector)) {
            mapped = item.value;
            break;
          }
        }
      }

      if (typeof mapped !== 'string' && norm.endsWith('.') && !norm.endsWith('...')) {
        const base = norm.slice(0, -1);
        const baseHit = activeTable[base] ?? normIndex[base] ?? (base.includes(' ') ? lowerIndex[base.toLowerCase()] : undefined);
        if (typeof baseHit === 'string') {
          const periodChar = typeof activeMeta.period === 'string' ? activeMeta.period : '.';
          mapped = /[.。।!?؟]$/.test(baseHit) ? baseHit : `${baseHit}${periodChar}`;
        }
      }

      if (typeof mapped === 'string') {
        unseenEnglish.delete(trimmed);
        if (CJK_CHAR_PATTERN.test(mapped) && SIMPLE_WORDS_PATTERN.test(raw)) return mapped;
        return raw.replace(trimmed, () => mapped);
      }

      if (!LATIN_CHAR_PATTERN.test(trimmed)) return null;
      const spanSep = typeof activeMeta.spanSeparator === 'string'
        ? activeMeta.spanSeparator
        : (state.locale === 'zh-CN' || state.locale === 'zh-TW' || state.locale === 'ja' ? '' : ' ');
      const dyn = applyDynamicTemplates(norm, activeMeta.dynamicRules, activeTable, lowerIndex, spanSep);
      if (typeof dyn === 'string') {
        unseenEnglish.delete(trimmed);
        return raw.replace(trimmed, () => dyn);
      }

      if (
        unseenEnglish.size < 500 &&
        trimmed.length >= 2 &&
        trimmed.length <= 280 &&
        !CJK_CHAR_PATTERN.test(trimmed) &&
        !/^(?:https?:|\/|~\/|[@#.\d])/.test(trimmed)
      ) {
        unseenEnglish.add(trimmed);
      }
      return null;
    }

    function rewriteTextNode(node) {
      const currentVal = node.nodeValue;
      if (!currentVal) return;
      const saved = LEDGER.texts.get(node);
      if (saved && saved.out === currentVal && saved.epoch === renderEpoch) return;

      const originText = saved && saved.out === currentVal ? saved.src : currentVal;
      const localized = lookupTranslation(originText, node.parentElement);

      if (typeof localized === 'string') {
        LEDGER.texts.set(node, { src: originText, out: localized, epoch: renderEpoch });
        if (node.nodeValue !== localized) node.nodeValue = localized;
      } else if (saved) {
        if (saved.out === currentVal) node.nodeValue = saved.src;
        LEDGER.texts.delete(node);
      }
    }

    function rewriteElementAttrs(el) {
      if (!el || el.nodeType !== 1) return;
      if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.closest(INPUT_SKIP_PARENTS)) return;

      let record = LEDGER.attrs.get(el);
      for (const name of LOCALIZED_ATTRS) {
        const cur = el.getAttribute(name);
        if (!cur) continue;
        if (name === 'aria-label' && cur.trim() === 'Cancel') continue;

        const prev = record?.[name];
        if (prev && prev.out === cur && prev.epoch === renderEpoch) continue;

        const originVal = prev && prev.out === cur ? prev.src : cur;
        const localized = lookupTranslation(originVal, el);

        if (typeof localized === 'string') {
          if (!record) {
            record = Object.create(null);
            LEDGER.attrs.set(el, record);
          }
          record[name] = { src: originVal, out: localized, epoch: renderEpoch };
          if (cur !== localized) el.setAttribute(name, localized);
        } else if (prev) {
          if (prev.out === cur) el.setAttribute(name, prev.src);
          delete record[name];
        }
      }
    }

    function localizeSubtree(root) {
      if (!root || state.locale === 'en') return;
      if (root.nodeType === 3) {
        if (root.parentElement && !isSkippedNode(root.parentElement)) rewriteTextNode(root);
        return;
      }
      if (root.nodeType !== 1) return;
      if (isSkippedNode(root)) {
        if (root.tagName === 'INPUT' || root.tagName === 'TEXTAREA') rewriteElementAttrs(root);
        return;
      }

      rewriteElementAttrs(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (n.nodeType === 1) {
            if (isSkippedNode(n)) {
              if (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') rewriteElementAttrs(n);
              return NodeFilter.FILTER_REJECT;
            }
            rewriteElementAttrs(n);
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) rewriteTextNode(walker.currentNode);
    }

    function restoreEnglishSubtree(root = document.body) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode;
        if (n.nodeType === 3) {
          const rec = LEDGER.texts.get(n);
          if (rec) {
            if (n.nodeValue === rec.out) n.nodeValue = rec.src;
            LEDGER.texts.delete(n);
          }
        } else if (n.nodeType === 1) {
          const bag = LEDGER.attrs.get(n);
          if (bag) {
            for (const name of LOCALIZED_ATTRS) {
              if (bag[name] && n.getAttribute(name) === bag[name].out) {
                n.setAttribute(name, bag[name].src);
              }
            }
            LEDGER.attrs.delete(n);
          }
        }
      }
    }

    function uiStrings() {
      if (state.locale === 'en') return EN_UI_CONTROLS;
      return Object.assign({}, EN_UI_CONTROLS, activeMeta.uiControls || {});
    }

    // -------------------------------------------------------------------------
    // State Transition (In-Memory Cache + On-Demand CDP Pack Streaming)
    // -------------------------------------------------------------------------
    function applyPrefs(patch, { broadcast = true, notifyHost = true, toastText = '' } = {}) {
      const nextState = Object.assign({}, state, patch);

      if (nextState.locale !== 'en' && !packs[nextState.locale]) {
        const info = getLocaleMetaInfo(nextState.locale);
        const sent = notifyHost && callHostBridge({ type: 'requestLocale', locale: nextState.locale, prefs: nextState });
        if (sent) {
          const labels = uiStrings();
          flashHudToast(fillTemplate(labels.toastLoading || 'Loading {name}...', { name: info.label }));
          return state;
        }
        // Fallback when running standalone without CDP host bridge
        return state;
      }

      state = nextState;
      if (state.locale !== 'en') {
        try {
          localStorage.setItem(STORAGE_LAST_LOCALE_KEY, state.locale);
        } catch {}
      }
      try {
        localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(state));
      } catch {}

      recomputeActiveDictionary();
      if (document.body) {
        if (state.locale === 'en') restoreEnglishSubtree(document.body);
        else localizeSubtree(document.body);
      }
      renderShadowCapsule();
      renderAppearanceControls();
      if (toastText) flashHudToast(toastText);

      if (notifyHost) {
        callHostBridge({ type: 'savePrefs', prefs: state });
      }
      if (broadcast && syncBus) {
        try {
          syncBus.postMessage({ type: 'prefs-updated', prefs: state, pack: state.locale !== 'en' ? packs[state.locale] : null });
        } catch {}
      }
      return state;
    }

    function receiveLocalePack(localeId, packData, syncedPrefs = null) {
      if (localeId && localeId !== 'en' && packData && typeof packData === 'object') {
        packs[localeId] = packData;
      }
      const nextPatch = Object.assign({}, syncedPrefs && typeof syncedPrefs === 'object' ? syncedPrefs : {}, { locale: localeId });
      const info = getLocaleMetaInfo(localeId);
      const nextLabels = localeId === 'en' ? EN_UI_CONTROLS : Object.assign({}, EN_UI_CONTROLS, packData?.meta?.uiControls || {});
      return applyPrefs(nextPatch, {
        broadcast: true,
        notifyHost: false,
        toastText: fillTemplate(nextLabels.toastSwitched || 'Language: {name}', { name: info.label })
      });
    }

    function getLastLocalizedId() {
      try {
        const saved = localStorage.getItem(STORAGE_LAST_LOCALE_KEY);
        if (saved && saved !== 'en' && localeMap.has(saved)) return saved;
      } catch {}
      if (bootData.initialPrefs?.locale && bootData.initialPrefs.locale !== 'en') return bootData.initialPrefs.locale;
      const firstLoaded = Object.keys(packs)[0];
      return firstLoaded || 'zh-CN';
    }

    function isPrimaryWorkbench() {
      const q = (sel) => (typeof document.querySelector === 'function' ? document.querySelector(sel) : null);
      if (q('link[href="/hive.css"]')) return false;
      const proto = window.location?.protocol || '';
      if (proto === 'plugin:' || proto === 'vscode-webview:') return false;
      return Boolean(
        window.self === window.top ||
        q('link[href="/jetbox.css"], link[href="/compiled_tailwind.css"], [data-testid="conversation-list-sidebar"], [data-testid="settings-sidebar"]')
      );
    }

    // -------------------------------------------------------------------------
    // Shadow-DOM Floating Capsule + Searchable 22-Language Popover + HUD Toast
    // -------------------------------------------------------------------------
    function getShadowHost() {
      const mountRoot = document.documentElement || document.body;
      if (!mountRoot || !isPrimaryWorkbench()) return null;
      let host = document.getElementById('agzh-overlay-root');
      if (!host) {
        host = document.createElement('div');
        host.id = 'agzh-overlay-root';
        host.setAttribute('data-agzh-ui', '1');
        host.setAttribute('dir', 'ltr');
        Object.assign(host.style, {
          position: 'fixed',
          inset: '0',
          pointerEvents: 'none',
          zIndex: '2147483647',
          direction: 'ltr'
        });
        host.attachShadow({ mode: 'open' });
        mountRoot.appendChild(host);
      } else if (host.parentElement !== mountRoot) {
        mountRoot.appendChild(host);
      }
      return host;
    }

    function flashHudToast(text) {
      const host = getShadowHost();
      const toast = host?.shadowRoot?.getElementById('hud-toast');
      if (!toast) return;
      toast.textContent = text;
      toast.classList.add('on');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('on'), 1500);
    }

    async function copyUntranslatedJson(btnEl) {
      if (document.body && state.locale !== 'en') localizeSubtree(document.body);
      const list = Array.from(unseenEnglish).filter((k) => !activeTable[k]).sort();
      const labels = uiStrings();
      if (list.length === 0) {
        const msg = labels.scanEmpty;
        flashHudToast(msg);
        if (btnEl) btnEl.textContent = msg;
        return list;
      }
      const skeleton = {};
      for (const item of list) skeleton[item] = '';
      try {
        await navigator.clipboard.writeText(JSON.stringify(skeleton, null, 2));
      } catch {}
      const msg = fillTemplate(labels.scanCopied, { n: list.length });
      flashHudToast(msg);
      if (btnEl) btnEl.textContent = msg;
      return list;
    }

    function renderShadowCapsule() {
      const host = getShadowHost();
      if (!host?.shadowRoot) return;
      const sr = host.shadowRoot;

      let pos = { right: 16, bottom: 16 };
      try {
        const saved = localStorage.getItem(STORAGE_POS_KEY);
        if (saved) pos = JSON.parse(saved);
      } catch {}

      const labels = uiStrings();
      const isLocalized = state.locale !== 'en';
      const curOption = getLocaleMetaInfo(state.locale);

      sr.innerHTML = `
        <style>
          :host { all: initial; font-family: system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans", "Malgun Gothic", "Microsoft YaHei", sans-serif; direction: ltr; }
          #hud-toast {
            position: fixed; top: 18px; left: 50%; transform: translate(-50%, -8px);
            padding: 6px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 500;
            background: rgba(20, 20, 24, 0.94); color: #f4f4f5;
            border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(10px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.32); opacity: 0; pointer-events: none;
            transition: opacity 0.16s ease, transform 0.16s ease;
          }
          #hud-toast.on { opacity: 1; transform: translate(-50%, 0); }
          #capsule {
            position: fixed; right: ${Math.max(8, Number(pos.right) || 16)}px; bottom: ${Math.max(8, Number(pos.bottom) || 16)}px;
            display: ${state.showCapsule ? 'inline-flex' : 'none'}; align-items: center;
            border-radius: 999px; background: rgba(24, 24, 28, 0.84); color: #e4e4e7;
            border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(12px);
            box-shadow: 0 4px 14px rgba(0,0,0,0.26); pointer-events: auto; user-select: none;
            font-size: 12px; opacity: 0.82; transition: opacity 0.16s ease, background 0.16s ease;
          }
          #capsule:hover, #capsule.expanded { opacity: 1; background: rgba(24, 24, 28, 0.96); }
          #cap-trigger {
            background: transparent; border: none; color: inherit; font: inherit; cursor: pointer;
            display: inline-flex; align-items: center; gap: 5px;
            padding: 4px 10px; border-radius: 999px; font-weight: 600; line-height: 1.3;
          }
          .led {
            width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
            background: ${!isLocalized ? '#a1a1aa' : state.preserveDevTerms ? '#38bdf8' : '#22c55e'};
          }
          #sheet {
            position: absolute; right: 0; bottom: calc(100% + 8px); width: 256px;
            background: rgba(22, 22, 26, 0.98); border: 1px solid rgba(255,255,255,0.16);
            border-radius: 12px; padding: 6px; box-shadow: 0 14px 36px rgba(0,0,0,0.48);
            display: none; flex-direction: column; gap: 4px;
          }
          #sheet.open { display: flex; }
          #lang-search {
            width: 100%; box-sizing: border-box; padding: 6px 9px; border-radius: 7px;
            border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06);
            color: #f4f4f5; font-size: 12px; outline: none;
          }
          #lang-search:focus { border-color: rgba(59, 130, 246, 0.75); background: rgba(255,255,255,0.09); }
          #lang-search::placeholder { color: #71717a; }
          #lang-list {
            max-height: 252px; overflow-y: auto; display: flex; flex-direction: column; gap: 2px;
            padding-right: 2px;
          }
          #lang-list::-webkit-scrollbar { width: 5px; }
          #lang-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.18); border-radius: 99px; }
          .item {
            background: transparent; border: none; border-radius: 7px; color: #e4e4e7;
            padding: 6px 9px; font-size: 12.5px; cursor: pointer;
            display: flex; justify-content: space-between; align-items: center; gap: 8px; text-align: left;
          }
          .item:hover { background: rgba(255,255,255,0.1); color: #fff; }
          .item.selected { background: rgba(37, 99, 235, 0.3); color: #93c5fd; font-weight: 600; }
          .item-right { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; font-size: 11px; color: #a1a1aa; }
          .rtl-tag {
            font-size: 9.5px; padding: 1px 4px; border-radius: 4px;
            background: rgba(168, 85, 247, 0.25); color: #d8b4fe; font-weight: 600;
          }
          .rule { height: 1px; background: rgba(255,255,255,0.1); margin: 2px 4px; }
          .sub { color: #a1a1aa; font-size: 11.5px; }
        </style>
        <div id="hud-toast"></div>
        <div id="capsule">
          <button type="button" id="cap-trigger" title="${curOption.label} (${curOption.id}) · Drag to reposition">
            <span class="led"></span>
            <span id="cap-label">${curOption.shortLabel}</span>
          </button>
          <div id="sheet">
            <input type="text" id="lang-search" autocomplete="off" spellcheck="false" placeholder="${labels.searchLangPlaceholder}" />
            <div id="lang-list"></div>
          </div>
        </div>
      `;

      const capsule = sr.getElementById('capsule');
      const triggerBtn = sr.getElementById('cap-trigger');
      const sheet = sr.getElementById('sheet');
      const searchInput = sr.getElementById('lang-search');
      const listBox = sr.getElementById('lang-list');
      if (!capsule || !triggerBtn || !sheet || !searchInput || !listBox) return;

      const stopBubble = (ev) => ev.stopPropagation();
      capsule.addEventListener('pointerdown', stopBubble);
      capsule.addEventListener('mousedown', stopBubble);
      searchInput.addEventListener('keydown', stopBubble);
      searchInput.addEventListener('keyup', stopBubble);
      searchInput.addEventListener('keypress', stopBubble);

      const renderList = (queryText = '') => {
        const q = String(queryText || '').trim().toLowerCase();
        listBox.innerHTML = '';

        const filtered = locales.filter((opt) => {
          if (!q) return true;
          return (
            opt.id.toLowerCase().includes(q) ||
            String(opt.label || '').toLowerCase().includes(q) ||
            String(opt.englishName || '').toLowerCase().includes(q) ||
            String(opt.shortLabel || '').toLowerCase().includes(q)
          );
        });

        // Sort: active locale first, then original manifest order
        const ordered = q
          ? filtered
          : [
              ...filtered.filter((o) => o.id === state.locale),
              ...filtered.filter((o) => o.id !== state.locale)
            ];

        for (const opt of ordered) {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-loc-item', opt.id);
          const isSel = state.locale === opt.id;
          b.className = `item ${isSel ? 'selected' : ''}`;
          const rtlBadge = opt.dir === 'rtl' ? '<span class="rtl-tag">RTL</span>' : '';
          b.innerHTML = `<span>${opt.label}</span><span class="item-right">${rtlBadge}<span>${opt.id}</span><span>${isSel ? '✓' : ''}</span></span>`;
          b.addEventListener('click', (ev) => {
            ev.stopPropagation();
            sheet.classList.remove('open');
            capsule.classList.remove('expanded');
            applyPrefs(
              { locale: opt.id },
              { toastText: fillTemplate(labels.toastSwitched, { name: opt.label }) }
            );
          });
          listBox.appendChild(b);
        }
      };

      renderList('');
      searchInput.addEventListener('input', () => renderList(searchInput.value));

      const sep = document.createElement('div');
      sep.className = 'rule';
      sheet.appendChild(sep);

      const devBtn = document.createElement('button');
      devBtn.type = 'button';
      devBtn.setAttribute('data-action', 'dev-terms');
      devBtn.className = 'item';
      devBtn.innerHTML = `<span>${labels.termsLabel}</span><span>${state.preserveDevTerms ? '✓' : ''}</span>`;
      devBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const next = !state.preserveDevTerms;
        applyPrefs({ preserveDevTerms: next }, { toastText: next ? labels.toastTermsOn : labels.toastTermsOff });
      });
      sheet.appendChild(devBtn);

      const hideBtn = document.createElement('button');
      hideBtn.type = 'button';
      hideBtn.className = 'item sub';
      hideBtn.textContent = labels.hidePillMenu;
      hideBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        applyPrefs({ showCapsule: false }, { toastText: labels.toastPillHidden });
      });
      sheet.appendChild(hideBtn);

      // Drag support WITHOUT setPointerCapture so normal click always triggers cleanly
      let suppressClickUntil = 0;
      capsule.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0 || sheet.contains(ev.target)) return;
        const r = capsule.getBoundingClientRect();
        const drag = {
          x0: ev.clientX,
          y0: ev.clientY,
          r0: Math.max(8, window.innerWidth - r.right),
          b0: Math.max(8, window.innerHeight - r.bottom),
          moved: false,
          pos: null
        };
        const onMove = (mv) => {
          const dx = mv.clientX - drag.x0;
          const dy = mv.clientY - drag.y0;
          if (!drag.moved && Math.hypot(dx, dy) > 6) drag.moved = true;
          if (!drag.moved) return;
          drag.pos = {
            right: Math.max(8, Math.min(window.innerWidth - 72, Math.round(drag.r0 - dx))),
            bottom: Math.max(8, Math.min(window.innerHeight - 40, Math.round(drag.b0 - dy)))
          };
          capsule.style.right = `${drag.pos.right}px`;
          capsule.style.bottom = `${drag.pos.bottom}px`;
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove, true);
          window.removeEventListener('pointerup', onUp, true);
          window.removeEventListener('pointercancel', onUp, true);
          if (drag.moved && drag.pos) {
            suppressClickUntil = Date.now() + 180;
            try {
              localStorage.setItem(STORAGE_POS_KEY, JSON.stringify(drag.pos));
            } catch {}
          }
        };
        window.addEventListener('pointermove', onMove, true);
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onUp, true);
      });

      const toggleSheet = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (Date.now() < suppressClickUntil) return;
        const open = !sheet.classList.contains('open');
        sheet.classList.toggle('open', open);
        capsule.classList.toggle('expanded', open);
        if (open) {
          searchInput.value = '';
          renderList('');
          setTimeout(() => searchInput.focus(), 20);
        }
      };
      triggerBtn.addEventListener('click', toggleSheet);
      capsule.addEventListener('contextmenu', toggleSheet);
    }

    // -------------------------------------------------------------------------
    // Appearance Settings Card Integration (#theme .agy-card)
    // -------------------------------------------------------------------------
    function renderAppearanceControls() {
      const themeBlock = document.getElementById('theme');
      const card = themeBlock?.querySelector('.agy-card');
      if (!card) return;

      let wrap = document.getElementById('agzh-settings-group');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.id = 'agzh-settings-group';
        wrap.setAttribute('data-agzh-ui', '1');
        wrap.className = 'divide-y divide-border border-t border-border';
        card.appendChild(wrap);
      } else if (wrap.parentElement !== card) {
        card.appendChild(wrap);
      }

      const stateSig = `${renderEpoch}:${state.locale}:${state.preserveDevTerms}:${state.showCapsule}`;
      if (wrap.getAttribute('data-sig') === stateSig) return;
      wrap.setAttribute('data-sig', stateSig);
      wrap.innerHTML = '';

      const labels = uiStrings();

      const buildToggle = (on, onChange) => {
        const track = document.createElement('button');
        track.type = 'button';
        track.setAttribute('role', 'switch');
        track.setAttribute('aria-checked', String(on));
        Object.assign(track.style, {
          width: '40px',
          height: '22px',
          padding: '2px',
          borderRadius: '999px',
          border: '1px solid rgba(128,128,128,0.3)',
          background: on ? '#2563eb' : 'rgba(128,128,128,0.24)',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          direction: 'ltr',
          transition: 'background 0.15s ease'
        });
        const thumb = document.createElement('span');
        Object.assign(thumb.style, {
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: '#fff',
          transform: on ? 'translateX(18px)' : 'translateX(0)',
          transition: 'transform 0.15s ease'
        });
        track.appendChild(thumb);
        track.addEventListener('click', (e) => {
          e.stopPropagation();
          onChange(!on);
        });
        return track;
      };

      const addSettingRow = (title, desc, control) => {
        const row = document.createElement('div');
        row.className = 'py-2 px-3 w-full bg-transparent flex justify-between gap-4 items-center';
        const info = document.createElement('div');
        info.className = 'flex-1 flex flex-col gap-0.5';
        const t = document.createElement('span');
        t.textContent = title;
        const d = document.createElement('span');
        d.className = 'text-sm text-muted-foreground whitespace-pre-wrap';
        d.textContent = desc;
        info.appendChild(t);
        info.appendChild(d);
        const right = document.createElement('div');
        right.className = 'shrink-0 flex items-center gap-2';
        right.appendChild(control);
        row.appendChild(info);
        row.appendChild(right);
        wrap.appendChild(row);
      };

      // Native-styled 22-Language Selector + Quick English Toggle
      const pickerWrap = document.createElement('div');
      Object.assign(pickerWrap.style, {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      });

      const select = document.createElement('select');
      select.setAttribute('data-agzh-select', 'locale');
      select.setAttribute('aria-label', labels.langLabel);
      Object.assign(select.style, {
        padding: '5px 10px',
        borderRadius: '7px',
        border: '1px solid rgba(128,128,128,0.32)',
        background: 'transparent',
        color: 'inherit',
        fontSize: '12.5px',
        cursor: 'pointer',
        minWidth: '175px',
        maxWidth: '250px'
      });

      for (const opt of locales) {
        const o = document.createElement('option');
        o.value = opt.id;
        o.textContent =
          opt.id === 'en'
            ? 'English (en)'
            : `${opt.label} (${opt.id})${opt.dir === 'rtl' ? ' · RTL' : ''}`;
        if (state.locale === opt.id) o.selected = true;
        select.appendChild(o);
      }
      select.value = state.locale;
      select.addEventListener('change', () => {
        const nextOpt = getLocaleMetaInfo(select.value);
        applyPrefs(
          { locale: select.value },
          { toastText: fillTemplate(labels.toastSwitched, { name: nextOpt.label }) }
        );
      });
      pickerWrap.appendChild(select);

      const quickBtn = document.createElement('button');
      quickBtn.type = 'button';
      const restoreTarget = state.locale === 'en' ? getLastLocalizedId() : 'en';
      const restoreInfo = getLocaleMetaInfo(restoreTarget);
      quickBtn.textContent = state.locale === 'en' ? restoreInfo.shortLabel : 'EN';
      quickBtn.setAttribute('title', state.locale === 'en' ? restoreInfo.label : labels.restoreEnglishBtn);
      Object.assign(quickBtn.style, {
        padding: '5px 9px',
        borderRadius: '7px',
        border: '1px solid rgba(128,128,128,0.28)',
        background: state.locale === 'en' ? '#2563eb' : 'transparent',
        color: state.locale === 'en' ? '#fff' : 'inherit',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer'
      });
      quickBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyPrefs(
          { locale: restoreTarget },
          { toastText: fillTemplate(labels.toastSwitched, { name: restoreInfo.label }) }
        );
      });
      pickerWrap.appendChild(quickBtn);

      addSettingRow(labels.langLabel, labels.langDesc, pickerWrap);

      addSettingRow(
        labels.termsLabel,
        labels.termsDesc,
        buildToggle(state.preserveDevTerms, (v) => applyPrefs({ preserveDevTerms: v }))
      );

      addSettingRow(
        labels.pillLabel,
        labels.pillDesc,
        buildToggle(state.showCapsule, (v) => applyPrefs({ showCapsule: v }))
      );
    }

    // -------------------------------------------------------------------------
    // Listeners & Mutation Batching
    // -------------------------------------------------------------------------
    function attachListeners() {
      if (typeof BroadcastChannel === 'function') {
        try {
          syncBus = new BroadcastChannel(BUS_CHANNEL_NAME);
          syncBus.onmessage = (ev) => {
            if (ev.data?.type === 'prefs-updated' && ev.data.prefs) {
              if (ev.data.pack && ev.data.prefs.locale && ev.data.prefs.locale !== 'en') {
                packs[ev.data.prefs.locale] = ev.data.pack;
              }
              applyPrefs(ev.data.prefs, { broadcast: false, notifyHost: false });
            }
          };
        } catch {}
      }

      if (state.hotkeys && isPrimaryWorkbench()) {
        keyListener = (ev) => {
          if (!ev.altKey || !ev.shiftKey || ev.metaKey || ev.ctrlKey) return;
          const labels = uiStrings();
          if (ev.code === 'KeyL') {
            ev.preventDefault();
            ev.stopPropagation();
            const targetId = state.locale === 'en' ? getLastLocalizedId() : 'en';
            const info = getLocaleMetaInfo(targetId);
            applyPrefs(
              { locale: targetId },
              { toastText: fillTemplate(labels.toastSwitched, { name: info.label }) }
            );
          } else if (ev.code === 'KeyB') {
            ev.preventDefault();
            ev.stopPropagation();
            const nextShow = !state.showCapsule;
            applyPrefs({ showCapsule: nextShow }, { toastText: nextShow ? labels.toastPillShown : labels.toastPillHidden });
          }
        };
        window.addEventListener('keydown', keyListener, true);
      }

      pointerListener = (ev) => {
        const host = document.getElementById('agzh-overlay-root');
        if (host?.shadowRoot) {
          const cap = host.shadowRoot.getElementById('capsule');
          const path = ev.composedPath ? ev.composedPath() : [];
          if (cap && !path.includes(cap)) {
            host.shadowRoot.getElementById('sheet')?.classList.remove('open');
            cap.classList.remove('expanded');
          }
        }
        setTimeout(renderAppearanceControls, 75);
      };
      document.addEventListener('click', pointerListener, true);
    }

    function drainDirty() {
      rafToken = 0;
      renderAppearanceControls();
      if (state.locale === 'en' || dirtyQueue.size === 0) {
        dirtyQueue.clear();
        return;
      }
      if (dirtyQueue.size > 250) {
        dirtyQueue.clear();
        if (document.body) localizeSubtree(document.body);
        return;
      }
      const items = Array.from(dirtyQueue);
      dirtyQueue.clear();
      for (const n of items) {
        if (n?.isConnected) localizeSubtree(n);
      }
    }

    function queueDrain() {
      if (!rafToken) rafToken = requestAnimationFrame(drainDirty);
      if (!timerToken) {
        timerToken = setTimeout(() => {
          timerToken = 0;
          drainDirty();
        }, 90);
      }
    }

    function start() {
      // If localStorage remembered a locale whose pack wasn't in the initial lean bundle, request it immediately from host
      if (state.locale !== 'en' && !packs[state.locale]) {
        const requested = callHostBridge({ type: 'requestLocale', locale: state.locale, prefs: state });
        if (!requested) {
          state.locale = bootData.initialPrefs?.locale || Object.keys(packs)[0] || 'en';
        }
      }

      recomputeActiveDictionary();
      if (!document.body) return;
      if (state.locale === 'en') restoreEnglishSubtree(document.body);
      else localizeSubtree(document.body);

      renderShadowCapsule();
      renderAppearanceControls();
      attachListeners();

      domObserver = new MutationObserver((list) => {
        let addedEl = false;
        for (const m of list) {
          if (m.type === 'characterData') {
            if (state.locale !== 'en') dirtyQueue.add(m.target);
          } else if (m.type === 'attributes') {
            if (state.locale !== 'en') rewriteElementAttrs(m.target);
          } else if (m.type === 'childList') {
            for (const node of m.addedNodes) {
              if (node.nodeType === 1) addedEl = true;
              if (state.locale !== 'en' && (node.nodeType === 1 || node.nodeType === 3)) dirtyQueue.add(node);
            }
          }
        }
        if (dirtyQueue.size > 0 || addedEl) queueDrain();
      });

      domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['title', 'placeholder', 'aria-label']
      });
    }

    function disposeListeners() {
      domObserver?.disconnect();
      domObserver = null;
      if (keyListener) window.removeEventListener('keydown', keyListener, true);
      if (pointerListener) document.removeEventListener('click', pointerListener, true);
      keyListener = null;
      pointerListener = null;
      try {
        syncBus?.close();
      } catch {}
      syncBus = null;
      if (rafToken) cancelAnimationFrame(rafToken);
      if (timerToken) clearTimeout(timerToken);
      if (toastTimer) clearTimeout(toastTimer);
      dirtyQueue.clear();
    }

    function unmount() {
      disposeListeners();
      document.getElementById('agzh-settings-group')?.remove();
      document.getElementById('agzh-overlay-root')?.remove();
      applyDirection('en');
      if (document.body) restoreEnglishSubtree(document.body);
      delete window.__AGZH__;
    }

    window.__AGZH__ = {
      stamp,
      getState: () => ({ ...state }),
      getLoadedLocales: () => Object.keys(packs),
      applyPrefs,
      receiveLocalePack,
      scanUntranslated() {
        if (document.body && state.locale !== 'en') localizeSubtree(document.body);
        return Array.from(unseenEnglish).filter((k) => !activeTable[k]).sort();
      },
      disposeListeners,
      unmount
    };

    if (document.body) start();
    else window.addEventListener('DOMContentLoaded', start, { once: true });
  };
})();
