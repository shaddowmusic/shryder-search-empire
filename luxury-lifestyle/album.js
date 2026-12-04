(() => {
  'use strict';
  const albumUrl = 'https://shaddowmusic.github.io/shryder-search-empire/luxury-lifestyle/';
  const track = (action) => {
    const detail = { action, page: location.pathname, album: 'Luxury Lifestyle' };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'shryder_album_share', ...detail });
    window.dispatchEvent(new CustomEvent('shryder_album_share', { detail }));
  };
  const input = document.getElementById('album-link');
  const status = document.getElementById('share-status');
  const copy = async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(albumUrl);
      status.textContent = 'Album link copied. Send it to your people.';
      track('copy_link');
    } catch (_) {
      input.focus(); input.select(); input.setSelectionRange(0, input.value.length);
      status.textContent = 'Link selected. Use your device’s Copy command to copy it.';
    }
  };
  document.querySelector('.enhanced-share').hidden = false;
  document.getElementById('copy-link').addEventListener('click', copy);
  const share = document.getElementById('native-share');
  if (typeof navigator.share !== 'function') share.hidden = true;
  else share.addEventListener('click', async () => {
    try {
      await navigator.share({title:'Luxury Lifestyle — Shaddow',text:'A soundtrack for the life you’re building. Listen to Luxury Lifestyle by Shaddow.',url:albumUrl});
      track('native_share');
    } catch (err) {
      if (err.name !== 'AbortError') {
        status.textContent = 'Sharing is unavailable here. Use Copy link or a sharing link below.';
      }
    }
  });
  input.addEventListener('click', () => input.select());
  const rows = Array.from(document.querySelectorAll('.track-row'));
  document.querySelector('.filter-tools').hidden = false;
  document.getElementById('track-search').addEventListener('input', (event) => {
    const query = event.target.value.trim().toLocaleLowerCase();
    let count = 0;
    rows.forEach(row => {
      const visible = row.querySelector('a').textContent.toLocaleLowerCase().includes(query);
      row.hidden = !visible;
      if (visible) count++;
    });
    document.getElementById('track-count').textContent = count + (count === 1 ? ' track' : ' tracks') + (query ? ' found' : '');
    document.getElementById('no-results').hidden = count !== 0;
  });
})();
