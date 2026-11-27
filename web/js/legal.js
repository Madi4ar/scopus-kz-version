(function () {
  let lang = 'kk';
  try { const saved = localStorage.getItem('dereksci-language'); lang = ['kk', 'ru', 'en'].includes(saved) ? saved : 'kk'; } catch (e) { /* по умолчанию казахский */ }
  function show(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-text]').forEach(a => { a.hidden = a.dataset.text !== l; });
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = document.querySelector(`[data-text="${l}"] h1`).textContent + ' — DerekSci';
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem('dereksci-language', b.dataset.lang); } catch (e) { /* без сохранения */ }
    show(b.dataset.lang);
  }));
  show(lang);
})();
