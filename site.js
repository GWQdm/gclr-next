(function () {
  // 从 version.json 读取官网最新版本，保持页面各处版本号一致
  fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
    .then(r => r.json())
    .then(v => {
      if (!v || !v.version) return;
      const ver = v.version;
      const set = (sel, text) => document.querySelectorAll(sel).forEach(el => { el.textContent = text; });
      const pill = document.querySelector('.pill');
      if (pill) pill.innerHTML = 'v' + ver + ' · 正式版 · GWQ 工作室';
      set('.dl-name .v', ver);
      set('#src-version', ver);
      const foot = document.querySelector('.foot-ver');
      if (foot) foot.textContent = 'v' + ver;
      const win = document.getElementById('btn-win');
      if (win && v.downloads && v.downloads.win) win.href = v.downloads.win;
      window.__GCLR_LATEST__ = v;
    })
    .catch(() => { });
})();
