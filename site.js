// Fill the download buttons with direct links to the newest release's files.
// Without JavaScript, or if GitHub can't be reached, they open the release page.
(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/metman2013/Tornyx/releases/latest', { headers: { accept: 'application/vnd.github+json' } });
    if (!r.ok) return;
    const rel = await r.json();
    const v = String(rel.tag_name || '').replace(/^v/, '');
    if (v) {
      document.getElementById('ver').textContent = `Version ${v}`;
      document.getElementById('ver2').textContent = `Version ${v}, released ${new Date(rel.published_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}.`;
    }
    for (const a of document.querySelectorAll('.dl-btn[data-asset]')) {
      const asset = (rel.assets || []).find((x) => x.name.endsWith(a.dataset.asset));
      if (asset) a.href = asset.browser_download_url;
    }
  } catch { /* keep the release-page links */ }
})();

// Screenshot tabs.
const shots = {
  records: 'Records view: all-time temperature, rain, wind, humidity and pressure records with their dates',
  trends: 'Trends view: 90 days of daily highs, lows and rain, with averages and extremes',
  month: 'Month view: averages, extremes and a chart of daily highs, lows and rain',
  noaa: 'A NOAA monthly climatological summary in the classic text layout',
};
const img = document.getElementById('shot');
for (const b of document.querySelectorAll('.tabs button')) {
  b.addEventListener('click', () => {
    for (const o of document.querySelectorAll('.tabs button')) o.setAttribute('aria-selected', String(o === b));
    const name = b.dataset.shot;
    img.style.opacity = '0';
    const next = new Image();
    next.onload = () => { img.src = next.src; img.alt = shots[name]; img.style.opacity = '1'; };
    next.src = `img/${name}.webp`;
  });
}

// Copy the Docker command.
document.getElementById('copy')?.addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText(document.getElementById('docker-cmd').textContent);
    e.target.textContent = 'Copied';
    setTimeout(() => { e.target.textContent = 'Copy'; }, 1600);
  } catch { /* clipboard not allowed */ }
});
