// @kandotrun/ui interactive preview — strictly Trusted Types & CSP compliant.
// Zero innerHTML, zero inline styles, zero el.style.* mutations.

const I18N = {
  ja: {
    pageTitle: "kan.ui — デザインシステム見本",
    announceAria: "お知らせ",
    announceText: "ゼロ依存・厳格 CSP / Trusted Types 準拠。send.2-38.com と giga-site.com の共通デザインシステム。",
    homeAria: "kan.ui トップへ",
    langGroupAria: "表示言語",
    themeGroupAria: "カラーテーマ",
    themeLight: "Light",
    themeDark: "Dark",
    heroEyebrow: "Shadcn 構造 × Bootstrap 2 光沢 × txt ブルー",
    heroTitle: "やわらかな光沢、迷わない構造。",
    heroLead: "外部フォント・CDN・JS フレームワーク不要。インライン style ゼロで、厳格 CSP と Trusted Types 環境のままライト／ダーク両対応の UI を組めます。",
    heroPrimaryCta: "コンポーネントを見る",
    heroSecondaryCta: "実画面のミニ見本",
    tokensHeading: "カラーと質感トークン",
    tokensDesc: "青は WCAG AA を満たす 3 段構成（非文字印・文字・光沢塗り）。塗りは background-color、光沢は background-image に分離します。",
    elevCardTitle: "カード（浮かせる）",
    elevCardDesc: "上端 1px ハイライトと低く柔らかい影。主要な操作領域に使います。",
    elevPanelTitle: "サブパネル（整える）",
    elevPanelDesc: "繊細なベベルと境界線。ファイル行やメタデータのまとまり向け。",
    elevWellTitle: "ウェル（へこませる）",
    elevWellDesc: "内向きの柔らかい影（--kan-inset-well）。控え・補助情報・コード枠に。",
    componentsHeading: "コンポーネント一覧",
    componentsDesc: "すべての部品をネイティブ HTML と純粋な CSS で構成しています。",
    compButtons: "ボタン",
    btnPrimary: "主要アクション",
    btnSecondary: "副次ボタン",
    btnGhost: "ゴースト",
    btnDanger: "取り消す",
    btnSmall: "小 (sm)",
    btnDangerSolid: "削除を確定",
    btnDisabled: "無効状態",
    compBadges: "バッジ・ステータスチップ",
    badgeNeutral: "標準",
    badgeInfo: "暗号化済み",
    badgeSuccess: "検証済み",
    badgeWarning: "1回閲覧",
    badgeDanger: "失効",
    chipReady: "公開中",
    chipPending: "同期中",
    chipWarning: "期限間近",
    chipDanger: "停止済み",
    compForms: "入力欄・セレクト・トグル",
    fieldTitleLabel: "タイトル",
    fieldTitlePlaceholder: "プロジェクト名を入力",
    fieldSelectLabel: "保持期間",
    opt1h: "1時間",
    opt24h: "24時間",
    opt7d: "7日",
    checkBurnTitle: "1回閲覧で自動削除",
    checkBurnDesc: "最初のダウンロード直後にサーバーから破棄します。",
    switchPasskeyTitle: "パスキー署名を要求",
    switchPasskeyDesc: "WebAuthn で送信者の一致を検証します。",
    compTabsDrop: "タブ切替・ドロップゾーン",
    catalogTabsAria: "入力方式",
    tabDrop: "ファイル",
    tabNote: "文章",
    dropTitle: "ファイルをドロップ",
    dropOr: "または ",
    dropPick: "ドラッグ状態を切替",
    dropLimit: "1個・10 GB まで",
    noteLabel: "送信する文章",
    notePlaceholder: "ここにテキストを貼り付け...",
    compAlertsProgress: "アラート・プログレス・トースト",
    btnShowToast: "トースト表示",
    alertInfoTitle: "端末内で暗号化",
    alertInfoBody: "復号鍵は URL の # 以降のみに保持され、サーバーへ送信されません。",
    alertSuccessTitle: "署名の一致を確認",
    alertSuccessBody: "公式リリースのビルドマニフェストと一致しています。",
    alertWarningTitle: "管理リンクは共有しないでください",
    alertWarningBody: "管理リンクを持つ人はいつでも公開を取り消せます。",
    progressLabel: "暗号化チャンクを送信中",
    progressAria: "処理の進捗",
    compCopyDialog: "コピー枠・コード・確認ダイアログ",
    shareUrlLabel: "共有リンク",
    shareUrlBadge: "受取人へ渡す",
    btnCopy: "コピー",
    btnCopied: "コピー済み",
    dialogHint: "破壊的操作はネイティブ <dialog> で確認します。",
    btnOpenDialog: "確認ダイアログを開く",
    screensHeading: "実画面のミニ見本（3パターン）",
    screensDesc: "フォーム送信型・ストリーム投稿型・設定ダイアログ型のレイアウト例です。",
    screenFormTitle: "1. フォーム送信型（send スタイル）",
    screenFormDesc: "単一目的のフォーム送信・暗号化共有向けの集中レイアウト。",
    readyBadge: "準備完了",
    miniExpiryLabel: "有効期限",
    miniExpiryHint: "期限後は自動的に取得できなくなります。",
    miniSendBtn: "共有リンクをつくる",
    miniSendDone: "リンクを作成しました",
    screenStreamTitle: "2. ストリーム投稿型",
    streamFilterAria: "投稿フィルタ",
    filterAll: "すべて",
    filterReady: "公開",
    streamInputLabel: "メモを投稿",
    streamPlaceholder: "短いログやメモを投稿...",
    streamHint: "Trusted Types 準拠で DOM に追加されます。",
    btnPost: "投稿する",
    streamSample1: "send.2-38.com と同じ青 3 段トークンで、ライト・ダーク両方の AA コントラストを確認しました。",
    streamSample2: "375px モバイル幅での横はみ出し 0px と厳格 CSP 違反 0 件を Playwright で自動検証。",
    screenSettingsTitle: "3. 設定ダイアログ型",
    kvOrigin: "配信オリジン",
    kvPolicy: "CSP ポリシー",
    kvState: "ステータス",
    settingAutoLockTitle: "非操作ロック",
    settingAutoLockDesc: "15 分後に端末メモリから鍵を消去します。",
    dangerZoneTitle: "公開リンクを取り消す",
    dangerZoneDesc: "取り消し後は即座にダウンロード不可になります。",
    btnRevoke: "取り消す",
    detailsSummary: "厳格 CSP・Trusted Types とアクセシビリティ設計について",
    detailsBody1: "この見本ページ自体が default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; require-trusted-types-for 'script' の厳格 CSP 下で動作します。",
    detailsBody2: "外部フォント・CDN・CSS url()・インライン style・innerHTML を一切使用せず、キーボード操作・強制カラー・prefers-reduced-motion に対応しています。",
    footerTagline: "やわらかな光沢、迷わない構造。",
    footerLinksAria: "関連リンク",
    navTokens: "トークン",
    navComponents: "コンポーネント",
    navScreens: "実画面見本",
    dialogTitle: "この共有リンクを取り消しますか？",
    btnClose: "閉じる",
    dialogBody: "取り消すと、リンクを知っている人もファイルをダウンロードできなくなります。この操作は元に戻せません。",
    btnCancel: "キャンセル",
    btnConfirmRevoke: "取り消す",
    toastCopied: "クリップボードにコピーしました",
    toastRevoked: "リンクを取り消しました（デモ）",
    toastPosted: "ストリームへ投稿しました",
    toastCreated: "共有リンクを作成しました（デモ）",
    toastDefault: "操作を受け付けました",
  },
  en: {
    pageTitle: "kan.ui — Design System Preview",
    announceAria: "Announcement",
    announceText: "Zero dependencies, strict CSP & Trusted Types ready. Shared design system for send.2-38.com and giga-site.com.",
    homeAria: "kan.ui home",
    langGroupAria: "Display language",
    themeGroupAria: "Color theme",
    themeLight: "Light",
    themeDark: "Dark",
    heroEyebrow: "Shadcn Structure × Bootstrap 2 Gloss × txt Blue",
    heroTitle: "Soft gloss, unmistakable structure.",
    heroLead: "No external fonts, no CDN, no JS framework. Zero inline styles — ready for strict CSP, Trusted Types, and Light/Dark themes out of the box.",
    heroPrimaryCta: "Explore components",
    heroSecondaryCta: "Mini screen demos",
    tokensHeading: "Color & Surface Tokens",
    tokensDesc: "Three-tier WCAG AA blue hierarchy (non-text mark, link text, glossy fill). Paint uses background-color and sheen uses background-image.",
    elevCardTitle: "Card (Elevated)",
    elevCardDesc: "1px top bevel highlight with a soft low shadow for primary workflows.",
    elevPanelTitle: "Sub-panel (Structured)",
    elevPanelDesc: "Crisp hairline border and subtle sheen for file rows and grouped metadata.",
    elevWellTitle: "Well (Recessed)",
    elevWellDesc: "Soft inset shadow (--kan-inset-well) for receipts, stubs, and code boxes.",
    componentsHeading: "Component Catalog",
    componentsDesc: "Every primitive is built on native semantic HTML and zero-dependency CSS.",
    compButtons: "Buttons",
    btnPrimary: "Primary action",
    btnSecondary: "Secondary",
    btnGhost: "Ghost",
    btnDanger: "Revoke",
    btnSmall: "Small (sm)",
    btnDangerSolid: "Confirm delete",
    btnDisabled: "Disabled",
    compBadges: "Badges & Status Chips",
    badgeNeutral: "Neutral",
    badgeInfo: "Encrypted",
    badgeSuccess: "Verified",
    badgeWarning: "Burn after read",
    badgeDanger: "Revoked",
    chipReady: "Ready",
    chipPending: "Syncing",
    chipWarning: "Expiring",
    chipDanger: "Revoked",
    compForms: "Inputs, Select & Toggles",
    fieldTitleLabel: "Title",
    fieldTitlePlaceholder: "Enter project name",
    fieldSelectLabel: "Retention",
    opt1h: "1 hour",
    opt24h: "24 hours",
    opt7d: "7 days",
    checkBurnTitle: "Delete after first download",
    checkBurnDesc: "Purge encrypted chunks right after the recipient downloads once.",
    switchPasskeyTitle: "Require passkey signature",
    switchPasskeyDesc: "Verify sender identity via WebAuthn before opening.",
    compTabsDrop: "Segmented Tabs & Dropzone",
    catalogTabsAria: "Input mode",
    tabDrop: "File",
    tabNote: "Text",
    dropTitle: "Drop a file here",
    dropOr: "or ",
    dropPick: "toggle dragging state",
    dropLimit: "1 file, up to 10 GB",
    noteLabel: "Message text",
    notePlaceholder: "Paste text here...",
    compAlertsProgress: "Alerts, Progress & Toast",
    btnShowToast: "Show toast",
    alertInfoTitle: "Encrypted on this device",
    alertInfoBody: "The decryption key stays in the URL hash and is never sent to the server.",
    alertSuccessTitle: "Signature verified",
    alertSuccessBody: "Matches the signed GitHub release build manifest.",
    alertWarningTitle: "Keep the management link private",
    alertWarningBody: "Anyone holding the management link can revoke the transfer.",
    progressLabel: "Uploading encrypted chunks",
    progressAria: "Upload progress",
    compCopyDialog: "Copy Box, Code & Confirm Dialog",
    shareUrlLabel: "Share link",
    shareUrlBadge: "Give to recipient",
    btnCopy: "Copy",
    btnCopied: "Copied",
    dialogHint: "Destructive actions confirm inside a native <dialog>.",
    btnOpenDialog: "Open confirm dialog",
    screensHeading: "Realistic Mini-Screen Demos (3 Patterns)",
    screensDesc: "Form submit, stream post, and settings dialog layouts in action.",
    screenFormTitle: "1. Form Submit (send style)",
    screenFormDesc: "Focused single-column layout for encrypted uploads and share forms.",
    readyBadge: "Ready",
    miniExpiryLabel: "Expiration",
    miniExpiryHint: "Links stop working automatically after expiration.",
    miniSendBtn: "Create share link",
    miniSendDone: "Share link created",
    screenStreamTitle: "2. Stream Post",
    streamFilterAria: "Stream filter",
    filterAll: "All",
    filterReady: "Ready",
    streamInputLabel: "Post a note",
    streamPlaceholder: "Write a short log or note...",
    streamHint: "Appended cleanly via DOM APIs under Trusted Types.",
    btnPost: "Post",
    streamSample1: "Verified WCAG AA contrast in both Light and Dark modes using the 3-tier blue hierarchy from send.2-38.com.",
    streamSample2: "Automated Playwright checks verify 0px overflow at 375px mobile and 0 strict CSP violations.",
    screenSettingsTitle: "3. Settings & Dialog",
    kvOrigin: "Origin",
    kvPolicy: "CSP policy",
    kvState: "Status",
    settingAutoLockTitle: "Inactivity lock",
    settingAutoLockDesc: "Clear in-memory keys automatically after 15 minutes.",
    dangerZoneTitle: "Revoke active share link",
    dangerZoneDesc: "Recipients will immediately lose download access.",
    btnRevoke: "Revoke",
    detailsSummary: "About Strict CSP, Trusted Types & Accessibility",
    detailsBody1: "This preview itself runs under default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; require-trusted-types-for 'script'.",
    detailsBody2: "Zero external fonts, CDNs, CSS url(), inline styles, or innerHTML — with full keyboard, forced-colors, and prefers-reduced-motion support.",
    footerTagline: "Soft gloss, unmistakable structure.",
    footerLinksAria: "Related links",
    navTokens: "Tokens",
    navComponents: "Components",
    navScreens: "Mini screens",
    dialogTitle: "Revoke this share link?",
    btnClose: "Close",
    dialogBody: "Recipients with this link will no longer be able to download the file. This action cannot be undone.",
    btnCancel: "Cancel",
    btnConfirmRevoke: "Revoke",
    toastCopied: "Copied to clipboard",
    toastRevoked: "Share link revoked (demo)",
    toastPosted: "Posted to stream",
    toastCreated: "Share link created (demo)",
    toastDefault: "Action completed",
  },
};

let currentLang = "ja";
let toastTimer = null;

function t(key) {
  return I18N[currentLang][key] ?? I18N.ja[key] ?? key;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer !== null) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
    toastTimer = null;
  }, 2600);
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ja";
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  for (const btn of document.querySelectorAll("[data-lang-btn]")) {
    const active = btn.getAttribute("data-lang-btn") === currentLang;
    btn.setAttribute("aria-pressed", String(active));
  }

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  }

  for (const el of document.querySelectorAll("[data-i18n-aria]")) {
    const key = el.getAttribute("data-i18n-aria");
    if (key) {
      el.setAttribute("aria-label", t(key));
    }
  }
}

function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = normalized;
  for (const btn of document.querySelectorAll("[data-theme-btn]")) {
    const active = btn.getAttribute("data-theme-btn") === normalized;
    btn.setAttribute("aria-pressed", String(active));
  }
}

function setupTabs() {
  for (const tablist of document.querySelectorAll('[role="tablist"]')) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

    const activate = (nextTab) => {
      for (const tab of tabs) {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panelId = tab.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
        }
      }
    };

    for (const tab of tabs) {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        const idx = tabs.indexOf(tab);
        let nextIdx = idx;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[nextIdx]);
        tabs[nextIdx].focus();
      });
    }
  }
}

function setupCopyButtons() {
  for (const btn of document.querySelectorAll("[data-copy-target]")) {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      const text = "value" in target ? String(target.value) : (target.textContent ?? "");

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(text);
        }
      } catch {
        // Fallback when clipboard permission is denied in restricted browser contexts.
      }

      btn.textContent = t("btnCopied");
      btn.dataset.copied = "true";
      showToast(t("toastCopied"));
      window.setTimeout(() => {
        btn.textContent = t("btnCopy");
        delete btn.dataset.copied;
      }, 1800);
    });
  }
}

function setupDialog() {
  const dialog = document.getElementById("confirm-dialog");
  if (!(dialog instanceof HTMLDialogElement)) return;

  const openers = [
    document.getElementById("open-confirm-dialog"),
    document.getElementById("settings-revoke-btn"),
  ];
  for (const opener of openers) {
    opener?.addEventListener("click", () => {
      if (!dialog.open) {
        dialog.showModal();
      }
    });
  }

  document.getElementById("dialog-cancel")?.addEventListener("click", () => dialog.close("cancel"));
  document.getElementById("dialog-close-x")?.addEventListener("click", () => dialog.close("cancel"));
  document.getElementById("dialog-confirm")?.addEventListener("click", () => {
    dialog.close("confirm");
    showToast(t("toastRevoked"));
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close("backdrop");
    }
  });
}

function setupInteractiveDemos() {
  // Language & theme toggles
  for (const btn of document.querySelectorAll("[data-lang-btn]")) {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn") ?? "ja");
    });
  }
  for (const btn of document.querySelectorAll("[data-theme-btn]")) {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme-btn") ?? "light");
    });
  }

  // Switch aria-checked sync
  for (const sw of document.querySelectorAll('input[role="switch"]')) {
    sw.addEventListener("change", () => {
      sw.setAttribute("aria-checked", String(sw.checked));
    });
  }

  // Dropzone dragging state toggle
  const dropzone = document.getElementById("catalog-dropzone");
  const dragBtn = document.getElementById("catalog-drag-toggle");
  dragBtn?.addEventListener("click", () => {
    dropzone?.classList.toggle("is-dragging");
  });

  // Textarea live UTF-8 byte counter
  const textarea = document.getElementById("catalog-textarea");
  const counter = document.getElementById("catalog-counter");
  const encoder = new TextEncoder();
  textarea?.addEventListener("input", () => {
    if (counter && textarea instanceof HTMLTextAreaElement) {
      const bytes = encoder.encode(textarea.value).length;
      counter.textContent = `${bytes} B / 100 MB`;
    }
  });

  // Progress steps
  const progress = document.getElementById("demo-progress");
  const progressLabel = document.getElementById("progress-value-label");
  for (const btn of document.querySelectorAll("[data-progress-step]")) {
    btn.addEventListener("click", () => {
      const val = Number(btn.getAttribute("data-progress-step"));
      if (progress instanceof HTMLProgressElement && Number.isFinite(val)) {
        progress.value = val;
        if (progressLabel) {
          progressLabel.textContent = `${val}%`;
        }
      }
    });
  }

  // Toast demo triggers
  document.getElementById("toast-demo-btn")?.addEventListener("click", () => {
    showToast(t("toastDefault"));
  });
  for (const btn of document.querySelectorAll("[data-toast-trigger]")) {
    btn.addEventListener("click", () => {
      showToast(`${btn.textContent ?? ""}`);
    });
  }

  // Mini-Screen 1: Form Submit demo
  const sendForm = document.getElementById("mini-send-form");
  const sendResult = document.getElementById("mini-send-result");
  sendForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (sendResult) {
      sendResult.hidden = false;
    }
    showToast(t("toastCreated"));
  });

  // Mini-Screen 2: Stream Post & Filter demo
  const streamForm = document.getElementById("stream-form");
  const streamInput = document.getElementById("stream-input");
  const streamList = document.getElementById("stream-list");

  streamForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!(streamInput instanceof HTMLTextAreaElement) || !streamList) return;
    const text = streamInput.value.trim();
    if (!text) return;

    const entry = document.createElement("div");
    entry.className = "kan-panel preview-stream-entry";
    entry.dataset.entryState = "ready";

    const row = document.createElement("div");
    row.className = "kan-row-between";

    const chip = document.createElement("span");
    chip.className = "kan-status-chip";
    chip.dataset.state = "ready";
    chip.setAttribute("data-i18n", "chipReady");
    chip.textContent = t("chipReady");

    const stamp = document.createElement("span");
    stamp.className = "kan-fine-print kan-mono";
    const now = new Date();
    stamp.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const body = document.createElement("p");
    body.textContent = text;

    row.append(chip, stamp);
    entry.append(row, body);
    streamList.prepend(entry);
    streamInput.value = "";
    showToast(t("toastPosted"));
  });

  for (const filterBtn of document.querySelectorAll("[data-stream-filter]")) {
    filterBtn.addEventListener("click", () => {
      const filter = filterBtn.getAttribute("data-stream-filter") ?? "all";
      for (const b of document.querySelectorAll("[data-stream-filter]")) {
        b.setAttribute("aria-pressed", String(b === filterBtn));
      }
      if (!streamList) return;
      for (const entry of streamList.querySelectorAll("[data-entry-state]")) {
        const state = entry.getAttribute("data-entry-state");
        entry.hidden = filter !== "all" && state !== filter;
      }
    });
  }
}

// Initialize respecting URL query params (?lang=en&theme=dark) for deterministic testing
const params = new URLSearchParams(window.location.search);
const initialLang = params.get("lang") === "en" ? "en" : "ja";
const initialTheme =
  params.get("theme") === "dark"
    ? "dark"
    : params.get("theme") === "light"
      ? "light"
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

applyLanguage(initialLang);
applyTheme(initialTheme);
setupTabs();
setupCopyButtons();
setupDialog();
setupInteractiveDemos();
