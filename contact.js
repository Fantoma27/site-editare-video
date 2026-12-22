/* Contact: writes the visitor's message and hands it to WhatsApp, Instagram or email.
   It has its own file on purpose, so a mistake in the reels or the animations cannot take it down.
   The page sends nothing by itself. */
(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const touch = matchMedia('(pointer: coarse)');
  // Browsers reject vibration before the first tap.
  const buzz = () => { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(12); };

  const brief = $('#brief');
  const draft = $('#draft');
  const instagram = $('#sendInstagram');
  const whatsapp = $('#sendWhatsapp');
  const email = $('#writeEmail');
  const address = $('#address');
  const status = $('#copyStatus');

  /* ================= The message =================
     A normal text box, so visitors can finish it on the page. The buttons change only their own part
     of the first sentence, so nothing the visitor typed is lost. */
  const LABELS = ['Ce vreau să obțin', 'Unde postez', 'Ce filmări am'];
  const emptyLabels = new RegExp('^(' + LABELS.join('|') + '): *$\\n?', 'gm');
  const message = () => draft.value.replace(emptyLabels, '').trim(); // without the labels left empty

  const chat = whatsapp.href;
  const mail = email.href.split('?')[0];
  // Kept in this tab only: phones may reload the page on the way back from Instagram, and what was typed must not be lost.
  function remember() {
    try { sessionStorage.setItem('brief', JSON.stringify([brief.elements.what.value, brief.elements.when.value, draft.value])); } catch (error) { /* storage is off: nothing is kept */ }
  }
  function recall() {
    try { return JSON.parse(sessionStorage.getItem('brief')); } catch (error) { return null; }
  }
  function updateLinks() {
    remember();
    whatsapp.href = chat + '?text=' + encodeURIComponent(message());
    email.href = mail + '?subject=' + encodeURIComponent('Proiect video') + '&body=' + encodeURIComponent(message().replace(/\n/g, '\r\n'));
  }

  const whatText = () => brief.elements.what.value;
  const whenText = () => (brief.elements.when.value ? ', ideal ' + brief.elements.when.value + '.' : '. Nu mă grăbesc.');
  let lastWhat = '';
  let lastWhen = '';
  function compose() {
    const what = whatText();
    const when = whenText();
    if (!draft.value.trim()) draft.value = 'Bună, Vicentiu!\n\nAm nevoie de ' + what + when + '\n\n' + LABELS.map((label) => label + ': ').join('\n');
    else draft.value = draft.value.replace(lastWhat, () => what).replace(lastWhen, () => when);
    lastWhat = what;
    lastWhen = when;
    updateLinks();
  }
  brief.addEventListener('change', (event) => { if (event.target !== draft) compose(); });
  brief.addEventListener('submit', (event) => event.preventDefault());
  draft.addEventListener('input', updateLinks);
  brief.reset(); // browsers may bring back old choices without the text that goes with them
  const kept = recall();
  if (kept) {
    [brief.elements.what.value, brief.elements.when.value, draft.value] = kept;
    lastWhat = whatText();
    lastWhen = whenText();
  }
  compose();
  brief.hidden = false;
  $('#sendHint').hidden = false;

  // Buttons further up the page can choose what the message asks for.
  document.querySelectorAll('[data-brief]').forEach((link) => link.addEventListener('click', () => {
    $('#what-' + link.dataset.brief).checked = true;
    compose();
  }));

  /* ================= Copying =================
     The old command comes first: it finishes inside the tap, before Instagram takes over the screen,
     and it also works in the in-app browsers that block or lack the clipboard API. */
  function copyOldWay(text) {
    const before = document.activeElement;
    const box = document.createElement('textarea');
    box.value = text;
    box.readOnly = true;
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.append(box);
    box.focus({ preventScroll: true });
    box.setSelectionRange(0, text.length);
    let done = false;
    try { done = document.execCommand('copy'); } catch (error) { /* reported below */ }
    box.remove();
    if (before && before !== document.body) before.focus({ preventScroll: true });
    return done;
  }
  function copyText(text) {
    if (copyOldWay(text)) { buzz(); return Promise.resolve(true); }
    if (!navigator.clipboard) return Promise.resolve(false);
    return navigator.clipboard.writeText(text).then(() => { buzz(); return true; }, () => false);
  }

  let sayTimer = 0;
  function say(text) {
    clearTimeout(sayTimer);
    status.textContent = text;
    sayTimer = setTimeout(() => { status.textContent = ''; }, 9000);
  }

  $('#copyDraft').addEventListener('click', (event) => {
    const button = event.currentTarget;
    copyText(message()).then((done) => {
      if (!done) { draft.focus(); draft.select(); }
      button.textContent = done ? 'Copiat' : 'Selectat, copiază-l';
      setTimeout(() => { button.textContent = 'Copiază mesajul'; }, 2600);
    });
  });
  const copyAddress = $('#copyEmail');
  copyAddress.hidden = false;
  copyAddress.addEventListener('click', () => copyText(address.textContent).then((done) => {
    if (done) { say('Adresa e copiată.'); return; }
    getSelection().selectAllChildren(address);
    say('Copierea e blocată aici. Ține apăsat pe adresă ca s-o copiezi.');
  }));

  /* ================= Sending ================= */
  // In-app browsers may refuse to open a second window, so touch screens go to the chat in the same one.
  if (touch.matches) [instagram, whatsapp].forEach((link) => link.removeAttribute('target'));

  // Instagram cannot receive a ready-made message by link, so it travels on the clipboard.
  instagram.addEventListener('click', () => copyText(message()).then((done) => {
    say(done ? 'Mesajul e copiat. Lipește-l în conversația de pe Instagram.' : 'Copiază mesajul de mai sus și lipește-l pe Instagram.');
  }));
  // If no mail app opens, the page is still in front a moment later: point to the other ways.
  [email, address].forEach((link) => link.addEventListener('click', () => setTimeout(() => {
    if (!document.hidden && (touch.matches || document.hasFocus())) say('Nu s-a deschis emailul? Scrie-mi pe WhatsApp sau copiază adresa.');
  }, 1500)));

  /* ================= "Vreau un clip" on phones =================
     Slides in when no other contact button is near, and never over the clips. */
  const pill = $('#pill');
  if ('IntersectionObserver' in window) {
    const near = new Set();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach((entry) => near[entry.isIntersecting ? 'add' : 'delete'](entry.target));
      pill.classList.toggle('is-in', !near.size);
    });
    document.querySelectorAll('.suite-cta, #reels, .ask .btn, #longform, #contact, .end').forEach((node) => watch.observe(node));
    pill.hidden = false;
  }
})();
