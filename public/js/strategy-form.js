/* Trusted brands section logic from original Webflow site */
(function(){
    const form = document.getElementById('dsStrategyForm');
    const ms = document.getElementById('dsPrimaryObjective');
    const trigger = ms.querySelector('.ds-ms-trigger');
    const checks = Array.from(ms.querySelectorAll('input[type="checkbox"]'));
    const hidden = document.getElementById('primaryObjectiveHidden');
    const error = document.getElementById('dsError');
    const successEl = document.getElementById('dsSuccess');
    const formLoadTime = Date.now();

    function close(){
      ms.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    function open(){
      ms.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
    function update(){
      const selected = checks.filter(c => c.checked).map(c => c.value);
      hidden.value = selected.join(', ');
      trigger.textContent = selected.length ? selected.join(', ') : 'Select objective(s)';
      error.style.display = 'none';
      hidden.required = selected.length === 0;
    }

    trigger.addEventListener('click', () => ms.classList.contains('open') ? close() : open());
    checks.forEach(c => c.addEventListener('change', update));
    update();

    document.addEventListener('click', (e) => { if(!ms.contains(e.target)) close(); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      update();
      if(!hidden.value){
        error.style.display = 'block';
        open();
        return;
      }

      const honey = form.querySelector('[name="_honey"]');
      if(honey && honey.value){ return; }
      if(Date.now() - formLoadTime < 3000){ return; }

      const btn = form.querySelector('.ds-btn');
      const btnText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.classList.add('ds-btn-sending');

      const data = new FormData(form);

      fetch('https://formsubmit.co/ajax/hello@digitalsquad.com.sg', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
      .then(r => r.json())
      .then(res => {
        if(res.success){
          form.style.display = 'none';
          successEl.style.display = 'block';
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: 'form_submission', form_name: 'Homepage' });
        } else {
          btn.textContent = btnText;
          btn.classList.remove('ds-btn-sending');
          alert('Something went wrong. Please try again.');
        }
      })
      .catch(() => {
        btn.textContent = btnText;
        btn.classList.remove('ds-btn-sending');
        alert('Something went wrong. Please try again.');
      });
    });
  })();

