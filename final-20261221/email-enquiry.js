document.querySelectorAll('[data-email-enquiry]').forEach(button => {
  const form = button.closest('form');
  const status = form.querySelector('[data-email-status]');
  button.addEventListener('click', async () => {
    if (!form.reportValidity() || button.disabled) return;
    const contact = form.querySelector('[data-reply-contact]');
    if (contact && !contact.value.trim()) {
      status.textContent = 'Add a callback phone number or email so we can reply.';
      contact.focus();
      return;
    }
    if (!['indochil.in','www.indochil.in'].includes(location.hostname)) {
      status.textContent = 'Preview only: form validation passed. No enquiry was sent or stored.';
      return;
    }
    const fields = [...form.querySelectorAll('input, select, textarea')].filter(field => field.value.trim());
    const lines = fields.map(field => {
      const label = field.labels?.[0]?.textContent.trim() || field.name || (field.hasAttribute('data-reply-contact') ? 'Callback phone or email' : 'Service detail');
      return label + ': ' + field.value.trim();
    });
    const message = [form.dataset.kind || 'Service enquiry', ...lines].join('\n');
    button.disabled = true;
    status.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({message})
      });
      const result = await response.json();
      if (!response.ok || result.accepted !== true) throw new Error('Submission unavailable');
      status.textContent = 'Your email enquiry was accepted for delivery.';
      // Optional analytics: use existing consent gate; never include form values or affect delivery.
      try {
        if (typeof window.indochilTrack === 'function') {
          window.indochilTrack('email_enquiry_accepted', {method: 'website_email'});
        }
      } catch { /* Analytics must not change enquiry status. */ }
    } catch {
      status.textContent = form.dataset.kind === 'Chiller site visit enquiry'
        ? 'Website email delivery could not be confirmed. Please avoid repeated submissions; you can '
        : 'Website email submission is unavailable. Use WhatsApp or ';
      const link = document.createElement('a');
      link.href = 'mailto:service@indochil.in?subject=Service%20enquiry&body=' + encodeURIComponent(message);
      link.textContent = 'open this enquiry in your email app';
      status.append(link, '.');
    } finally {
      button.disabled = false;
    }
  });
});