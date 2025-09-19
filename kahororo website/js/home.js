(() => {
  const yearEl = document.getElementById('year');
  if(yearEl){ yearEl.textContent = String(new Date().getFullYear()); }

  // Announcements ticker
  const ticker = document.getElementById('tickerTrack');
  const items = (window.KahororoStore?.getAnnouncements() || []).slice(0,5);
  if(ticker){
    if(items.length === 0){ ticker.textContent = 'No announcements at this time.'; }
    else {
      ticker.innerHTML = items.map(a => `<span class="ticker-item">${a.text}</span>`).join(' · ');
    }
  }

  // Home feed
  const feed = document.getElementById('homeFeed');
  const latest = window.KahororoStore?.getLatestCombined(3) || [];
  if(feed){
    feed.innerHTML = latest.map(item => {
      const date = new Date(item.date).toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
      const img = item.image ? `<img alt="" src="${item.image}" loading="lazy">` : '';
      const body = item.body ? `<p>${item.body.substring(0,120)}...</p>` : '';
      const badge = item.kind === 'event' ? 'Event' : 'News';
      return `
        <article class="card">
          <div class="meta"><span class="badge">${badge}</span> <span class="muted">${date}</span></div>
          <h3>${item.title || ''}</h3>
          ${img}
          ${body}
        </article>
      `;
    }).join('');
  }
})();


