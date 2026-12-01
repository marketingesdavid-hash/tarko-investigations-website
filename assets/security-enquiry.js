(() => {
  const form = document.getElementById('enquiry');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const body = Array.from(form.querySelectorAll('label')).map(label => {
      const field = label.querySelector('input,textarea');
      return `${label.childNodes[0].textContent.trim()}: ${String(values.get(field.name) || '').trim()}`;
    }).join('\r\n\r\n');
    const subject = `DHTS × TARKÓ — ${String(values.get('company') || '').trim()}`;
    window.location.href = `mailto:contact@tarko-investigations.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.getElementById('form-status').textContent = form.dataset.prepared;
  });
})();
