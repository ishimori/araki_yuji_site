// accordion.js - 業績ページのアコーディオン制御 & 年別グルーピング

(function () {

  // ─── ハッシュ指定セクションを自動展開 ───────────────────────────────
  function openByHash() {
    const hash = location.hash;
    if (!hash) return;
    const target = document.querySelector(hash);
    if (!target) return;
    const details = target.closest('details.achievement-section');
    if (details) {
      details.open = true;
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  }

  // ─── 共通: セパレータ BR でエントリ分割 & 年抽出 ────────────────────
  function splitEntries(bodyEl) {
    const parts = bodyEl.innerHTML.split(/\n[ \t]*<br\s*\/?>[ \t]*\n/i);
    return parts.map(p => p.trim()).filter(p => p.length > 0);
  }

  function extractYear(html) {
    const text = html.replace(/<[^>]+>/g, '');
    // YYYYMM（6桁）・YYYYMMDD（8桁）・YYYYDDD（7桁）など混在に対応
    const m = text.match(/(?<!\d)((?:19|20)\d{2})\d{1,4}(?!\d)/);
    return m ? m[1] : null;
  }

  // ─── 年ごとにアコーディオン（入れ子）────────────────────────────────

  // エントリ HTML から1行目（タイトル）を抽出
  function extractTitle(entryHtml) {
    const text = entryHtml
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '');
    return text.trim().split('\n')[0].trim();
  }

  function groupByYearAccordion(bodyEl) {
    const entries = splitEntries(bodyEl);
    if (entries.length === 0) return;

    // 年ごとにまとめる（順序保持）
    const groups = [];   // [{ year, entries[] }]
    const indexMap = {};

    entries.forEach(entry => {
      const year = extractYear(entry) || '年不明';
      if (indexMap[year] === undefined) {
        indexMap[year] = groups.length;
        groups.push({ year, entries: [] });
      }
      groups[indexMap[year]].entries.push(entry);
    });

    // HTML 生成
    let html = '';
    groups.forEach(({ year, entries: yearEntries }) => {
      const count = yearEntries.length;
      const preview = extractTitle(yearEntries[0]);
      const inner = yearEntries
        .map(e => `<div class="paper-entry">${e}\n</div>`)
        .join('\n');
      html += `<details class="year-section">
  <summary>
    <span class="year-label">${year}</span>
    <span class="year-preview">${preview}</span>
    <span class="year-count">${count}件</span>
  </summary>
  <div class="year-entries">${inner}</div>
</details>\n`;
    });

    bodyEl.innerHTML = html;
  }

  // ─── 初期化 ──────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {

    openByHash();
    window.addEventListener('hashchange', openByHash);
    document.querySelectorAll('.jump-nav a').forEach(link => {
      link.addEventListener('click', () => setTimeout(openByHash, 10));
    });

    // 著書・論文・その他報告書・学会発表: 年ごとアコーディオン
    ['books', 'thesis', 'reports', 'academic-paper'].forEach(anchorId => {
      const anchor = document.getElementById(anchorId);
      if (!anchor) return;
      const body = anchor.closest('details.achievement-section')
                         ?.querySelector('.achievement-body');
      if (body) groupByYearAccordion(body);
    });

  });

})();
