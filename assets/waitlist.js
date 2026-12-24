(async () => {
  let settings;
  try {
    const r = await fetch('/api/waitlist', {cache:'no-store'});
    settings = await r.json();
    if (!r.ok || !['staging','live'].includes(settings.status) || !settings.sitekey || !settings.noticeVersion) return;
  } catch { return; }
  function attach() {
    const form = document.querySelector('#workflo-waitlist-form');
    if (!form || form.dataset.connected) return false;
    form.dataset.connected = 'true';
    const input = form.querySelector('[name=email]');
    const button = form.querySelector('button');
    const status = form.parentElement.querySelector('[role=status]');
    const widget = form.querySelector('#workflo-turnstile');
    let token = '', widgetId, loading = false, submitting = false;
    status.textContent = settings.status === 'staging' ? 'Staging only. Use a workflo-qa-…@example.test address.' : 'Share your email for Workflo early-access updates.';
    if (settings.status === 'staging') input.placeholder = 'workflo-qa-test@example.test';
    form.addEventListener('focusin', () => {
      if (loading) return; loading = true;
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = () => { widgetId = window.turnstile.render(widget, {sitekey:settings.sitekey, action:settings.action,
        callback: value => {token=value; button.disabled=submitting;},
        'expired-callback': () => {token='';button.disabled=true;},
        'error-callback': () => {token='';button.disabled=true;status.textContent='Verification unavailable. Reload to try again.';}}); };
      script.onerror = () => {status.textContent='Verification did not load. Reload to try again.';};
      document.head.append(script);
    }, {once:true});
    form.addEventListener('submit', async e => {
      e.preventDefault(); e.stopImmediatePropagation();
      if (!token || submitting) return;
      submitting=true;button.disabled=true;status.textContent='Submitting…';
      try {
        const response = await fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:input.value, token, noticeVersion:settings.noticeVersion}),signal:AbortSignal.timeout(12000)});
        const data=await response.json(); status.textContent=response.ok ? data.message : data.error;
        if (response.ok) form.reset();
      } catch { status.textContent='The request could not be confirmed. Please try again.'; }
      finally {submitting=false;token='';button.disabled=true;if(widgetId!==undefined) window.turnstile.reset(widgetId);}
    }, true);
    return true;
  }
  if (!attach()) { const observer=new MutationObserver(() => {if (attach()) observer.disconnect();}); observer.observe(document.documentElement,{childList:true,subtree:true}); }
})();
