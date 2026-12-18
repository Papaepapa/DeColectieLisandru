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

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
    renderContacts();
    if (!ageConfirmed) showAgeGate();
  });
})();
