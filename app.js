'use strict';
(() => {
  const data = window.LERNSET;
  const $ = id => document.getElementById(id);
  const key = 'geschichte-pruefung-2:v1';
  const valid = new Set(['again', 'unsure', 'known']);
  let scores = {}, storageAvailable = true, view = 'learn', deck = [], index = 0, revealed = false;
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '{}');
    if (parsed && typeof parsed === 'object') for (const card of data.cards) {
      if (valid.has(parsed[card.id])) scores[card.id] = parsed[card.id];
    }
  } catch { storageAvailable = false; }
  const topicName = id => data.topics.find(t => t.id === id).title;
  const goalOf = card => data.goals.find(g => g.id === card.goal);
  const stateName = card => ({again:'Noch einmal', unsure:'Fast gewusst', known:'Sicher'}[scores[card.id]] || 'Noch nicht bewertet');
  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function option(value, text) {
    const node = el('option', text); node.value = value; return node;
  }
  data.topics.forEach(t => $('topic').append(option(t.id, t.title)));
  function fillGoals() {
    const previous = $('goal').value;
    $('goal').replaceChildren(option('all', 'Alle Lernziele'));
    data.goals.filter(g => $('topic').value === 'all' || g.topic === $('topic').value)
      .forEach(g => $('goal').append(option(g.id, `${g.id} · ${g.text}`)));
    if ([...$('goal').options].some(o => o.value === previous)) $('goal').value = previous;
  }
  function filtered() {
    const query = $('search').value.trim().toLocaleLowerCase('de');
    return data.cards.filter(c => {
      const status = scores[c.id];
      const matchState = $('state').value === 'all' || ($('state').value === 'new' && !status)
        || ($('state').value === 'known' && status === 'known')
        || ($('state').value === 'practice' && ['again', 'unsure'].includes(status));
      return ($('topic').value === 'all' || c.topic === $('topic').value)
        && ($('goal').value === 'all' || c.goal === $('goal').value) && matchState
        && (!query || [c.question, ...c.answer, c.note, c.id, topicName(c.topic), goalOf(c).text].join(' ').toLocaleLowerCase('de').includes(query));
    });
  }
  function updateProgress() {
    const count = data.cards.filter(c => scores[c.id] === 'known').length;
    $('known').textContent = count;
    $('progress').setAttribute('aria-valuenow', count);
    $('progress-fill').style.width = `${count / data.cards.length * 100}%`;
    if (!storageAvailable) $('storage-note').textContent = 'Speichern ist hier nicht verfügbar. Der Lernstand gilt für diese Sitzung.';
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(scores)); }
    catch { storageAvailable = false; }
    updateProgress();
  }
  function resetDeck() { deck = filtered(); index = 0; render(); }
  function renderCard() {
    const c = deck[index];
    if (!c) return;
    revealed = false;
    $('card-topic').textContent = topicName(c.topic);
    $('card-position').textContent = `${index + 1} / ${deck.length}`;
    $('card-meta').textContent = `${c.id} · ${c.kind} · ${stateName(c)}`;
    $('question').textContent = c.question;
    $('card-goal').textContent = `Lernziel ${c.goal}: ${goalOf(c).text}`;
    $('answer-list').replaceChildren(...c.answer.map(a => el('li', a)));
    $('card-note').textContent = c.note;
    $('card-note').hidden = !c.note;
    $('card-source').textContent = c.source;
    $('answer').hidden = true; $('rating').hidden = true; $('reveal-area').hidden = false;
    $('reveal').setAttribute('aria-expanded', 'false');
    $('previous').disabled = index === 0;
    $('next').disabled = index === deck.length - 1;
  }
  function renderList() {
    const list = $('list-view'); list.replaceChildren();
    for (const c of deck) {
      const item = el('details', undefined, 'list-card');
      item.append(el('summary', c.question));
      item.append(el('p', `${c.id} · ${topicName(c.topic)} · ${c.kind} · ${stateName(c)}`, 'list-meta'));
      const ul = el('ul'); ul.append(...c.answer.map(a => el('li', a))); item.append(ul);
      if (c.note) item.append(el('aside', c.note, 'source-note'));
      item.append(el('p', c.source, 'source')); list.append(item);
    }
  }
  function renderGoals() {
    const list = $('goals-view'); list.replaceChildren();
    for (const t of data.topics) {
      const gs = data.goals.filter(g => g.topic === t.id && deck.some(c => c.goal === g.id));
      if (!gs.length) continue;
      const section = el('article', undefined, 'goal-block'); section.append(el('h2', t.title));
      for (const g of gs) {
        const all = data.cards.filter(c => c.goal === g.id), shown = deck.filter(c => c.goal === g.id);
        const row = el('div', undefined, 'goal-row');
        const button = el('button', 'Dieses Ziel üben');
        button.addEventListener('click', () => {
          $('topic').value = g.topic; fillGoals(); $('goal').value = g.id;
          setView('learn'); resetDeck(); $('question').scrollIntoView({block:'center'});
        });
        row.append(button, el('p', `${g.id} · ${g.text}`), el('small', `${shown.length} Karten im Filter · ${all.filter(c => scores[c.id] === 'known').length} von ${all.length} sicher`));
        section.append(row);
      }
      list.append(section);
    }
  }
  function render() {
    index = Math.max(0, Math.min(index, deck.length - 1));
    $('result-count').textContent = `${deck.length} von ${data.cards.length} Karten in deiner Auswahl`;
    $('empty').hidden = deck.length > 0;
    for (const v of ['learn','list','goals']) {
      $(`${v}-view`).hidden = view !== v || !deck.length;
      $(`${v}-tab`).classList.toggle('selected', view === v);
      $(`${v}-tab`).setAttribute('aria-pressed', view === v);
    }
    $('deck-tools').hidden = view !== 'learn' || !deck.length;
    if (view === 'learn') renderCard();
    if (view === 'list') renderList();
    if (view === 'goals') renderGoals();
    updateProgress();
  }
  function setView(next) { view = next; render(); }
  function reveal() {
    if (revealed || !deck.length || view !== 'learn') return;
    revealed = true; $('answer').hidden = false; $('rating').hidden = false; $('reveal-area').hidden = true;
    $('reveal').setAttribute('aria-expanded', 'true');
    $('rating').querySelector('button').focus({preventScroll:true});
  }
  function move(offset) {
    index = Math.max(0, Math.min(deck.length - 1, index + offset)); renderCard();
  }
  function rate(value) {
    if (!revealed || !deck.length) return;
    const current = deck[index]; scores[current.id] = value; save();
    const ids = new Set(filtered().map(c => c.id));
    const oldIndex = index; deck = deck.filter(c => ids.has(c.id));
    // Preserve shuffled order; stay at the shifted next card if the current one left the filter.
    index = ids.has(current.id) ? (oldIndex + 1) % deck.length : Math.min(oldIndex, deck.length - 1);
    render(); if (deck.length) $('reveal').focus({preventScroll:true});
  }
  $('topic').addEventListener('change', () => { fillGoals(); resetDeck(); });
  for (const id of ['goal','state']) $(id).addEventListener('change', resetDeck);
  $('search').addEventListener('input', resetDeck);
  for (const v of ['learn','list','goals']) $(`${v}-tab`).addEventListener('click', () => setView(v));
  $('reveal').addEventListener('click', reveal);
  $('previous').addEventListener('click', () => move(-1));
  $('next').addEventListener('click', () => move(1));
  document.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => rate(b.dataset.rate)));
  $('shuffle').addEventListener('click', () => {
    for (let i=deck.length-1; i>0; i--) { const j = Math.floor(Math.random()*(i+1)); [deck[i],deck[j]] = [deck[j],deck[i]]; }
    index = 0; render();
  });
  $('clear-filters').addEventListener('click', () => {
    $('topic').value = 'all'; fillGoals(); $('goal').value = 'all'; $('state').value = 'all'; $('search').value = ''; resetDeck();
  });
  $('reset').addEventListener('click', () => {
    if (window.confirm('Alle gespeicherten Selbsteinschätzungen für dieses Lernset löschen?')) { scores = {}; save(); resetDeck(); }
  });
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.target.isContentEditable || ['INPUT','SELECT','TEXTAREA','SUMMARY'].includes(event.target.tagName) || view !== 'learn' || !deck.length) return;
    if (event.code === 'Space' && event.target.tagName !== 'BUTTON') { event.preventDefault(); reveal(); }
    if (['1','2','3'].includes(event.key) && revealed) { event.preventDefault(); rate({1:'again',2:'unsure',3:'known'}[event.key]); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
  });
  let printDetails = [];
  window.addEventListener('beforeprint', () => {
    renderList(); printDetails = [...$('list-view').querySelectorAll('details')];
    printDetails.forEach(d => d.open = true);
  });
  window.addEventListener('afterprint', () => printDetails.forEach(d => d.open = false));
  $('print').addEventListener('click', () => window.print());
  fillGoals(); resetDeck();
})();
