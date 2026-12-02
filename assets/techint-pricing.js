(() => {
  const deadline = Date.parse('2026-12-08T23:59:59+01:00');
  const early = Date.now() <= deadline;
  const format = n => new Intl.NumberFormat('hu-HU').format(n) + ' Ft';
  const standard = early ? 27992 : 34990;
  document.querySelectorAll('[data-techint-price]').forEach(el => { el.textContent = format(standard); });
  if (!early) {
    document.querySelectorAll('[data-techint-early]').forEach(el => { el.textContent = document.documentElement.lang === 'en' ? 'Regular participation fee: HUF 34,990.' : 'Teljes részvételi díj: 34 990 Ft. Az early bird akció lezárult.'; });
    // The homepage banner is also translated dynamically by the existing page.
    const banner = document.querySelector('[data-i18n-html="topHumint"]');
    if (banner) {
      const clean = () => { if (banner.textContent.includes('EARLY BIRD')) banner.innerHTML = banner.innerHTML.replace('27 992 FT – EARLY BIRD 20%', '34 990 FT'); };
      new MutationObserver(clean).observe(banner, {childList:true, subtree:true});
      clean();
    }
  }
  const select = document.getElementById('discount');
  const fee = kind => kind === 'mbf' ? 20994 : kind === 'returning' ? 24493 : standard;
  if (select) {
    if (!early) select.options[0].textContent = 'Teljes részvételi díj – 34 990 Ft';
    const update = () => {
      const amount = fee(select.value);
      document.getElementById('selected-fee').textContent = format(amount);
      document.getElementById('participation-fee').value = amount;
    };
    select.addEventListener('change', update);
    update();
    select.form.addEventListener('submit', () => {
      try { sessionStorage.setItem('techint-registration', JSON.stringify({kind:select.value, time:Date.now()})); } catch (_) {}
    });
  }
  const payment = document.getElementById('payment-amount');
  if (payment) {
    try {
      const stored = JSON.parse(sessionStorage.getItem('techint-registration'));
      if (stored && Date.now() - stored.time < 3600000 && ['standard','returning','mbf'].includes(stored.kind)) {
        const amount = stored.kind === 'standard' ? (stored.time <= deadline ? 27992 : 34990) : fee(stored.kind);
        payment.textContent = format(amount);
      }
    } catch (_) {}
  }
})();
