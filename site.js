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
      // 下载按钮统一以 version.json 的 downloads 为准，页面内静态链接仅作无脚本兜底
      if (v.downloads) {
        document.querySelectorAll('[data-dl]').forEach(a => {
          const u = v.downloads[a.getAttribute('data-dl')];
          if (u) a.href = u;
        });
      }
      window.__GCLR_LATEST__ = v;
    })
    .catch(() => { });

  // 从 source.json 读取源码包直链与 SHA256，避免网页里硬编码下载地址
  fetch('source.json?t=' + Date.now(), { cache: 'no-store' })
    .then(r => r.json())
    .then(s => {
      if (!s || !s.url) return;
      document.querySelectorAll('#src-dl,#src-dl2').forEach(a => { a.href = s.url; });
      if (s.name) {
        document.querySelectorAll('.src-row').forEach(row => {
          if (row.textContent.indexOf('源码包') === 0 || row.firstElementChild.textContent === '源码包') {
            row.lastElementChild.textContent = s.name;
          }
        });
      }
      const sha = document.getElementById('src-sha');
      if (sha) sha.textContent = s.sha256 || '见 source.json';
    })
    .catch(() => { });
})();
