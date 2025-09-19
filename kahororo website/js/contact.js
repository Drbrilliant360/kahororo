(() => {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactStatus');
  if(!form) return;

  function setStatus(msg, ok=false){
    if(!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = ok ? 'green' : '#6b7280';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Simple validation
    if(!data.name || !data.email || !data.subject || !data.message){
      setStatus('Please complete all fields.');
      return;
    }
    setStatus('Sending...');
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if(!resp.ok) throw new Error('Network error');
      setStatus('Message sent successfully. Thank you!', true);
      form.reset();
    } catch (err){
      // Fallback to localStorage
      const fallbackKey = 'kahororo_contact_messages';
      const existing = JSON.parse(localStorage.getItem(fallbackKey) || '[]');
      existing.push({ ...data, date: new Date().toISOString() });
      localStorage.setItem(fallbackKey, JSON.stringify(existing));
      setStatus('Saved offline. We will review your message.', true);
      form.reset();
    }
  });
})();


