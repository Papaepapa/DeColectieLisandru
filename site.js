(function () {
  const AGE_KEY = 'lisandru-varsta-confirmata';
  const root = document.documentElement;
  let ageConfirmed = false;
  try { ageConfirmed = localStorage.getItem(AGE_KEY) === 'da'; } catch (e) { /* stocare indisponibilă */ }

  const style = document.createElement('style');
  style.textContent = `
    html.age-pending body > *:not(.age-gate) { visibility: hidden; }
    html.age-pending body { overflow: hidden; }
    .age-gate { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 1.5rem;
      background: radial-gradient(ellipse 70% 60% at 50% 30%, rgba(74,53,39,.55), transparent 70%), #0e0d0c;
      color: #ebe3d3; font: 300 16px/1.7 'Jost', system-ui, sans-serif; text-align: center; animation: ageIn .6s ease; }
    .age-gate-card { width: min(460px, 100%); padding: clamp(2rem,6vw,3rem) clamp(1.4rem,5vw,2.6rem); border: 1px solid rgba(198,162,80,.35);
      background: linear-gradient(160deg, rgba(28,26,21,.92), rgba(14,13,12,.92)); box-shadow: 0 30px 80px rgba(0,0,0,.55); }
    .age-gate svg { width: 46px; height: 46px; margin: 0 auto 1.2rem; display: block; }
    .age-gate .ag-brand { color: #f5f0e6; font: 400 1.5rem 'Playfair Display', serif; letter-spacing: .3em; text-transform: uppercase; }
    .age-gate .ag-sub { color: #c6a250; font-size: .6rem; letter-spacing: .42em; text-transform: uppercase; }
    .age-gate h2 { margin: 1.8rem 0 .6rem; color: #f5f0e6; font: italic 400 1.9rem/1.2 'Cormorant Garamond', serif; }
    .age-gate p { color: #a69b85; font-size: .9rem; }
    .age-gate .ag-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin-top: 1.8rem; }
    .age-gate button { min-height: 50px; padding: .8rem 1.6rem; border: 1px solid #c6a250; background: #c6a250; color: #0e0d0c;
      font: 500 .72rem 'Jost', sans-serif; letter-spacing: .18em; text-transform: uppercase; cursor: pointer; transition: background .25s, color .25s; }
    .age-gate button:hover { background: #f5f0e6; border-color: #f5f0e6; }
    .age-gate button.ag-no { background: transparent; color: #c6a250; }
    .age-gate button.ag-no:hover { background: transparent; color: #f5f0e6; border-color: #f5f0e6; }
    .age-gate button:focus-visible { outline: 2px solid #d8be82; outline-offset: 3px; }
    .age-gate .ag-legal { margin-top: 1.8rem; font-size: .68rem; opacity: .8; }
    @keyframes ageIn { from { opacity: 0; } to { opacity: 1; } }
    .contact-list { display: grid; gap: 0; }
    .contact-list > a, .contact-list > span { display: flex; align-items: center; gap: .9rem; padding: .95rem 0; border-bottom: 1px solid rgba(198,162,80,.22); color: #ebe3d3; transition: color .25s; }
    .contact-list > :first-child { border-top: 1px solid rgba(198,162,80,.22); }
    .contact-list > a:hover { color: #c6a250; }
    .contact-list svg { width: 20px; height: 20px; flex-shrink: 0; color: #c6a250; }
    .contact-list small { display: block; color: #a69b85; font-size: .62rem; letter-spacing: .24em; text-transform: uppercase; }

    /* Meniul de sus al paginilor interioare */
    section[id] { scroll-margin-top: 90px; }
    header.site-header { position: sticky; top: 0; z-index: 25; gap: 1.5rem; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
    header.site-header::before { content: ""; position: absolute; inset: 0; z-index: -1; background: rgba(14,13,12,.86); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
    .site-nav-links { display: flex; align-items: center; gap: 1.6rem; list-style: none; margin: 0; padding: 0; }
    .site-nav-links a { position: relative; padding-bottom: 3px; color: #ebe3d3; font: 400 .74rem 'Jost', sans-serif; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; opacity: .82; transition: opacity .3s, color .3s; }
    .site-nav-links a::after { content: ""; position: absolute; left: 0; bottom: 0; width: 0; height: 1px; background: #c6a250; transition: width .35s ease; }
    .site-nav-links a:hover, .site-nav-links a[aria-current="page"] { opacity: 1; color: #c6a250; }
    .site-nav-links a:hover::after, .site-nav-links a[aria-current="page"]::after { width: 100%; }
    .site-nav-links a.site-nav-cta { padding: .6rem 1.3rem; border: 1px solid #c6a250; color: #c6a250; opacity: 1; }
    .site-nav-links a.site-nav-cta::after { display: none; }
    .site-nav-links a.site-nav-cta:hover, .site-nav-links a.site-nav-cta[aria-current="page"] { background: #c6a250; color: #0e0d0c; }
    .site-nav-toggle { display: none; flex-direction: column; gap: 6px; padding: 6px; border: 0; background: none; cursor: pointer; }
    .site-nav-toggle span { width: 26px; height: 2px; background: #f5f0e6; transition: .35s; }
    .site-nav-toggle.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
    .site-nav-toggle.open span:nth-child(2) { opacity: 0; }
    .site-nav-toggle.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }
    @media (max-width: 1180px) {
      .site-nav-links { position: fixed; inset: 0 0 0 auto; z-index: 1; width: min(78vw, 320px); height: 100vh; flex-direction: column; justify-content: center; align-items: flex-start; gap: 1.8rem; padding: 3rem 2.4rem; border-left: 1px solid rgba(198,162,80,.22); background: rgba(12,11,9,.98); transform: translateX(100%); transition: transform .5s cubic-bezier(.2,.7,.3,1); }
      .site-nav-links.open { transform: translateX(0); }
      .site-nav-links a { font-size: 1rem; }
      .site-nav-toggle { display: flex; position: relative; z-index: 2; }
      body.nav-open { overflow: hidden; }
    }

    /* Distribuie */
    .share-fab { position: fixed; right: clamp(.9rem,2.5vw,1.6rem); bottom: clamp(.9rem,2.5vw,1.6rem); z-index: 20; font-family: 'Jost', system-ui, sans-serif; }
    .share-toggle { display: inline-flex; align-items: center; gap: .55rem; min-height: 46px; padding: .7rem 1.15rem; border: 1px solid rgba(198,162,80,.6); border-radius: 999px; background: rgba(14,13,12,.82); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #f5f0e6; font: 500 .68rem 'Jost', sans-serif; letter-spacing: .16em; text-transform: uppercase; cursor: pointer; box-shadow: 0 10px 30px rgba(0,0,0,.4); transition: border-color .25s, color .25s; }
    .share-toggle:hover, .share-toggle:focus-visible, .share-fab.open .share-toggle { border-color: #c6a250; color: #c6a250; outline: none; }
    .share-toggle svg { width: 16px; height: 16px; }
    .share-panel { position: absolute; right: 0; bottom: calc(100% + .7rem); display: grid; gap: .35rem; width: 236px; padding: .6rem; border: 1px solid rgba(198,162,80,.35); border-radius: 18px; background: rgba(20,18,14,.96); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 20px 50px rgba(0,0,0,.5); opacity: 0; pointer-events: none; transform: translateY(8px); transition: opacity .25s, transform .25s; }
    .share-fab.open .share-panel { opacity: 1; pointer-events: auto; transform: none; }
    .share-panel p { padding: .3rem .5rem .4rem; color: #a69b85; font-size: .62rem; letter-spacing: .2em; text-transform: uppercase; }
    .share-item { display: flex; align-items: center; gap: .8rem; width: 100%; padding: .6rem .65rem; border: 0; border-radius: 12px; background: transparent; color: #ebe3d3; font: 400 .9rem 'Jost', sans-serif; text-align: left; cursor: pointer; transition: background .2s, color .2s; }
    .share-item:hover, .share-item:focus-visible { background: rgba(198,162,80,.12); color: #c6a250; outline: none; }
    .share-item svg { width: 20px; height: 20px; flex-shrink: 0; color: #c6a250; }
    .share-toast { position: absolute; right: 0; bottom: calc(100% + .7rem); width: max-content; max-width: min(300px, 80vw); padding: .6rem .9rem; border: 1px solid rgba(198,162,80,.45); border-radius: 12px; background: rgba(14,13,12,.95); color: #ebe3d3; font-size: .8rem; line-height: 1.45; opacity: 0; pointer-events: none; transform: translateY(6px); transition: opacity .25s, transform .25s; }
    .share-toast.show { opacity: 1; transform: none; }
    body.modal-open .share-fab, body.lightbox-open .share-fab, body.nav-open .share-fab { display: none; }
    @media print { .share-fab { display: none !important; } }
  `;
  document.head.appendChild(style);

  if (!ageConfirmed) root.classList.add('age-pending');

  const ICONS = {
    location: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.4"/>',
    email: '<rect x="3" y="5.5" width="18" height="13" rx="1" stroke="currentColor" stroke-width="1.4"/><path d="M3.5 6.5L12 13l8.5-6.5" stroke="currentColor" stroke-width="1.4"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 005.5 5.5l1.5-2 4.5 1.5v3a2 2 0 01-2 2A16 16 0 014.5 5.5a2 2 0 012-2z" stroke="currentColor" stroke-width="1.4"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor"/>',
    facebook: '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 00-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V9a.5.5 0 01.5-.5z" stroke="currentColor" stroke-width="1.4"/>'
  };
  const LABELS = { location: 'Unde ne găsești', email: 'Scrie-ne', phone: 'Telefon', instagram: 'Instagram', facebook: 'Facebook' };

  function renderContacts() {
    const contact = (window.siteConfig && window.siteConfig.contact) || {};
    document.querySelectorAll('[data-contact-list]').forEach(list => {
      list.classList.add('contact-list');
      list.innerHTML = '';
      Object.keys(LABELS).forEach(key => {
        const value = contact[key];
        if (!value) return;
        const href = key === 'email' ? `mailto:${value}` : key === 'phone' ? `tel:${value.replace(/\s+/g, '')}` : key === 'location' ? '' : value;
        const item = document.createElement(href ? 'a' : 'span');
        if (href) {
          item.href = href;
          if (/^https?:/.test(href)) { item.target = '_blank'; item.rel = 'noopener'; }
        }
        const shown = key === 'instagram' || key === 'facebook'
          ? value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
          : value;
        item.innerHTML = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[key]}</svg><span><small></small><span class="cv"></span></span>`;
        item.querySelector('small').textContent = LABELS[key];
        item.querySelector('.cv').textContent = shown;
        list.appendChild(item);
      });
    });
  }

  function showAgeGate() {
    const gate = document.createElement('div');
    gate.className = 'age-gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'ageGateTitle');
    gate.innerHTML = `
      <div class="age-gate-card">
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 3C14 10 12 15 12 21a8 8 0 0016 0c0-6-2-11-8-18zM20 29v8M14 37h12" stroke="#C6A250" stroke-width="1.3"/></svg>
        <div class="ag-brand">Lisandru</div>
        <div class="ag-sub">DeColecție</div>
        <h2 id="ageGateTitle">Bine ai venit în via noastră.</h2>
        <p class="ag-question">Acest site spune povestea unui vin. Ai împlinit 18 ani?</p>
        <div class="ag-actions">
          <button type="button" class="ag-yes">Da, am peste 18 ani</button>
          <button type="button" class="ag-no">Nu încă</button>
        </div>
        <p class="ag-legal">Consumul excesiv de alcool dăunează grav sănătății.</p>
      </div>`;
    document.body.appendChild(gate);
    const yes = gate.querySelector('.ag-yes');
    yes.focus();
    yes.addEventListener('click', () => {
      try { localStorage.setItem(AGE_KEY, 'da'); } catch (e) { /* stocare indisponibilă */ }
      root.classList.remove('age-pending');
      gate.remove();
    });
    gate.querySelector('.ag-no').addEventListener('click', () => {
      gate.querySelector('.ag-question').textContent = 'Te așteptăm cu drag când vei împlini 18 ani. Până atunci, via crește și pentru tine.';
      gate.querySelector('.ag-actions').remove();
    });
  }

  function setupSiteNav() {
    const toggle = document.querySelector('.site-nav-toggle');
    const links = document.querySelector('.site-nav-links');
    if (!toggle || !links) return;
    const page = location.pathname.split('/').pop() || 'index.html';
    links.querySelectorAll('a').forEach(a => {
      if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
    });
    const setOpen = open => {
      toggle.classList.toggle('open', open);
      links.classList.toggle('open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && links.classList.contains('open')) setOpen(false); });
  }

  const SHARE_ICONS = {
    share: '<path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    facebook: ICONS.facebook,
    instagram: ICONS.instagram,
    tiktok: '<path d="M13.5 3v11.5a3.5 3.5 0 11-3.5-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 3c.4 2.6 2.4 4.6 5 4.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    link: '<path d="M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'
  };

  function setupShare() {
    const fab = document.createElement('div');
    fab.className = 'share-fab';
    const item = (key, label) => `<button type="button" class="share-item" data-share="${key}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${SHARE_ICONS[key]}</svg>${label}</button>`;
    fab.innerHTML = `
      <div class="share-panel" id="sharePanel" role="menu" aria-label="Distribuie site-ul">
        <p>Distribuie povestea</p>
        ${item('facebook', 'Facebook')}${item('instagram', 'Instagram')}${item('tiktok', 'TikTok')}${item('link', 'Copiază linkul')}
      </div>
      <div class="share-toast" role="status" aria-live="polite"></div>
      <button type="button" class="share-toggle" aria-expanded="false" aria-controls="sharePanel"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${SHARE_ICONS.share}</svg>Distribuie</button>`;
    document.body.appendChild(fab);

    const toggle = fab.querySelector('.share-toggle');
    const toast = fab.querySelector('.share-toast');
    const setOpen = open => { fab.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    let toastTimer = null;
    const showToast = text => {
      toast.textContent = text;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
    };
    const shareData = () => ({
      url: location.href,
      title: document.title,
      text: 'LISANDRU DeColecție – povestea unei vii de familie din Izvor, Dolj. 100 de sticle, 100 de povești.'
    });
    const copyLink = async url => {
      try { await navigator.clipboard.writeText(url); return true; }
      catch (e) {
        const field = document.createElement('textarea');
        field.value = url; field.setAttribute('readonly', ''); field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        field.remove();
        return ok;
      }
    };
    // Instagram și TikTok nu permit distribuirea unui link direct din browser:
    // pe telefon deschidem meniul nativ de distribuire, altfel copiem linkul.
    const shareToApp = async (appName, appUrl) => {
      const data = shareData();
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (isTouch && navigator.share) {
        try { await navigator.share(data); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const copied = await copyLink(data.url);
      showToast(copied
        ? `Linkul a fost copiat. Lipește-l în ${appName}, într-o postare, story sau în bio.`
        : `Copiază linkul din bara de adrese și lipește-l în ${appName}.`);
      window.open(appUrl, '_blank', 'noopener');
    };

    toggle.addEventListener('click', () => setOpen(!fab.classList.contains('open')));
    fab.querySelectorAll('.share-item').forEach(button => {
      button.addEventListener('click', async () => {
        const data = shareData();
        setOpen(false);
        if (button.dataset.share === 'facebook') {
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(data.url)}`, '_blank', 'noopener,width=640,height=560');
        } else if (button.dataset.share === 'instagram') {
          shareToApp('Instagram', 'https://www.instagram.com/');
        } else if (button.dataset.share === 'tiktok') {
          shareToApp('TikTok', 'https://www.tiktok.com/');
        } else {
          showToast(await copyLink(data.url) ? 'Linkul a fost copiat.' : 'Copiază linkul din bara de adrese.');
        }
      });
    });
    document.addEventListener('click', event => { if (!fab.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && fab.classList.contains('open')) { setOpen(false); toggle.focus(); } });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
    renderContacts();
    setupSiteNav();
    setupShare();
    if (!ageConfirmed) showAgeGate();
  });
})();
