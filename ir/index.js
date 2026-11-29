(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- nav ---------- */
  var nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () {
    burger.classList.toggle('on'); links.classList.toggle('open');
  });
  $$('a', links).forEach(function (a) {
    a.addEventListener('click', function () { burger.classList.remove('on'); links.classList.remove('open'); });
  });

  /* ---------- reveal on scroll ---------- */
  $$('.card,.layer,.asset,.pipe__step,.why div,.aside div,.shops,.code,.calc,.checks li,.steps5 li,.sec__head,.cta')
    .forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  $$('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  /* ---------- counters ---------- */
  function count(el) {
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0),
        pre = el.dataset.prefix || '', suf = el.dataset.suffix || '', t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (to * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } });
  }, { threshold: .6 }) : null;
  $$('[data-count]').forEach(function (el) { if (cio) cio.observe(el); });

  /* ---------- calculator ---------- */
  var ids = ['price', 'fact', 'log', 'mkt'];
  var fmt = new Intl.NumberFormat('ru-RU');
  function calc() {
    var v = {};
    ids.forEach(function (id) {
      v[id] = +$('#' + id).value;
      $('#o_' + (id === 'fact' ? 'fact' : id)).textContent = fmt.format(v[id]);
    });
    var profit = v.price - (v.fact + v.log + v.mkt);
    var margin = v.price ? profit / v.price * 100 : 0;
    $('#r_profit').textContent = fmt.format(Math.round(profit)) + ' ₽';
    $('#r_margin').textContent = margin.toFixed(1) + '%';
    $('#meter').style.width = Math.max(0, Math.min(margin / 40 * 100, 100)) + '%';
    var note = $('#r_note');
    if (margin < 0) note.textContent = 'Проект убыточен — пересмотрите смету';
    else if (margin < 20) note.textContent = 'Ниже целевого коридора 20–30%';
    else if (margin <= 30) note.textContent = 'В целевом коридоре 20–30%';
    else note.textContent = 'Выше целевого коридора — проверьте конкурентность цены';
  }
  ids.forEach(function (id) { $('#' + id).addEventListener('input', calc); });
  calc();

  /* ---------- deal flow ---------- */
  var statuses = [
    ['lead_received', 'Заявка получена', 'Новый лид', 'Аккаунт-менеджер'],
    ['lead_contacted', 'Обсуждаем задачу', 'Первичный контакт', 'Аккаунт-менеджер'],
    ['need_discovery', 'Формируем задачу', 'Выявление потребности', 'Аналитик'],
    ['result_definition', 'Согласуем результат', 'Описание результата', 'Аналитик'],
    ['bft_preparation', 'Готовим бизнес-требования', 'Подготовка БФТ', 'Аналитик'],
    ['technical_specification', 'Готовим ТЗ и смету', 'Проектирование ТЗ', 'Инженер'],
    ['proposal_and_contract', 'Согласуем предложение', 'КП и договор', 'Аккаунт-менеджер'],
    ['client_payment', 'Оформляем оплату', 'Контроль платежа', 'Финансы'],
    ['engineering_and_preparation', 'Проектируем и готовим', 'Инжиниринг', 'Инженер'],
    ['production', 'Результат в производстве', 'Контроль производства', 'Завод-партнёр'],
    ['quality_control', 'Проверяем качество', 'ОТК и технадзор', 'Контролёр качества'],
    ['delivery_and_installation', 'Доставляем и устанавливаем', 'Логистика и монтаж', 'Аккаунт-менеджер'],
    ['client_acceptance', 'Принимаете результат', 'Приёмка клиентом', 'Аккаунт-менеджер'],
    ['correction', 'Устраняем замечания', 'Корректирующие действия', 'Контролёр качества'],
    ['final_payment', 'Завершаем оплату', 'Заключительный расчёт', 'Финансы'],
    ['deal_won', 'Результат передан, оплата завершена', 'Сделка успешно', 'Терминальный'],
    ['deal_lost', 'Сделка закрыта', 'Закрыта без продажи', 'Терминальный']
  ];
  var tl = $('#timeline'), view = 'client';
  function render() {
    tl.innerHTML = statuses.map(function (s, i) {
      var cls = s[0] === 'deal_won' ? ' st--won' : s[0] === 'deal_lost' ? ' st--lost' : '';
      var title = view === 'client' ? s[1] : s[2];
      var sub = view === 'client' ? 'Что видит клиент' : 'Владелец: ' + s[3];
      return '<div class="st' + cls + '" style="transition-delay:' + i * 40 + 'ms"><small>' +
        String(i + 1).padStart(2, '0') + '</small><b>' + title + '</b><span>' + sub + '</span></div>';
    }).join('');
    requestAnimationFrame(function () { requestAnimationFrame(function () { tl.classList.add('in'); }); });
  }
  render();
  $$('.switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.switch button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); view = b.dataset.view; tl.classList.remove('in'); render();
    });
  });

  /* ---------- form (front-end only) ---------- */
  var form = $('#form'), msg = $('#formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'contact'].forEach(function (n) {
      var f = form.elements[n];
      f.classList.remove('err');
      if (!f.value.trim()) { f.classList.add('err'); ok = false; }
    });
    if (!ok) { msg.textContent = 'Заполните имя и контакт'; return; }
    // TODO: подключить отправку на сервер / CRM (amoCRM, Bitrix24)
    msg.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
    form.reset();
  });
})();
