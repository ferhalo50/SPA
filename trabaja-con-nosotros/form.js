(() => {
  'use strict';
  const form = document.querySelector('#application-form');
  if(!window.recruitmentConfig?.localTestMode){
    form.hidden=true;
    document.querySelector('#fields').disabled=true;
    form.addEventListener('submit',event=>event.preventDefault());
    return;
  }
  form.hidden=false;
  const status = document.querySelector('#form-status');
  const button = document.querySelector('#submit');
  const later=window.recruitmentConfig?.photoPolicy==='later';
  const fields = later?['name','phone','consent']:['name', 'phone', 'photo', 'consent'];
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  let busy = false;
  const i18n=window.recruitmentI18n;
  let statusKey='',submissionId='',optimizedPhoto=null,sourcePhoto=null;const fieldErrors={};
  const photoModule=()=>import('./photo.mjs');
  function render(){
    status.textContent=statusKey?i18n.t(statusKey):'';
    fields.forEach(id=>{document.getElementById(id+'-error').textContent=fieldErrors[id]?i18n.t(fieldErrors[id]):'';});
    button.textContent=i18n.t(busy?'loading':'submit');
    document.querySelector('#mode-notice').textContent=i18n.t(local?'local':'disabled');
    document.querySelector('#file-info').textContent=form.elements.photo.files[0]?.name||i18n.t('nofile');
  }
  document.addEventListener('languagechange',render);
  function message(key) { statusKey=key;render();status.focus(); }
  function error(id, key) { fieldErrors[id]=key;document.getElementById(id+'-error').textContent=key?i18n.t(key):''; document.getElementById(id).setAttribute('aria-invalid',String(!!key)); }
  form.addEventListener('input',()=>{submissionId='';statusKey='';render();});
  form.addEventListener('change',()=>{submissionId='';});
  async function validate() {
    fields.forEach(id => error(id, ''));
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const photo = form.elements.photo.files[0];
    if (name.length < 2 || name.length > 120 || /[<>\x00-\x1f]/.test(name)) error('name','name');
    if (!/^\+?[\d ()-]+$/.test(phone) || phone.replace(/\D/g,'').length < 10 || phone.replace(/\D/g,'').length > 15) error('phone','phone');
    if (!form.elements.consent.checked) error('consent','consent');
    if(later) { /* The server also rejects unexpected photos under this policy. */ }
    else if (!photo) error('photo','photo');
    else if (!['image/jpeg','image/png'].includes(photo.type)) error('photo','type');
    else if (photo.size > 16*1024*1024 || photo.size === 0) error('photo','size');
    else {
      try { if(sourcePhoto!==photo){optimizedPhoto=await (await photoModule()).optimizePhoto(photo);sourcePhoto=photo;} }
      catch (e) { error('photo',['type','size','pixels','corrupt'].includes(e.message)?e.message:'processing'); }
    }
    const invalid = fields.find(id => document.getElementById(id).getAttribute('aria-invalid')==='true');
    if(invalid) document.getElementById(invalid).focus();
    return !invalid;
  }
  form.elements.photo.addEventListener('change',()=> {sourcePhoto=null;optimizedPhoto=null;document.querySelector('#file-info').textContent=form.elements.photo.files[0]?.name || '';});
  document.querySelector('#choose-photo').addEventListener('click',()=>form.elements.photo.click());
  form.addEventListener('submit', async event => {
    event.preventDefault(); if (busy) return;
    if (!local) return message('disabled');
    busy=true; button.disabled=true; statusKey='';render();
    try {
      if (!await validate()) return;
      submissionId ||= Date.now()+'.'+crypto.randomUUID();
      const payload=new FormData(form);if(later)payload.delete('photo');else payload.set('photo',optimizedPhoto);payload.set('submissionId',submissionId);payload.set('privacyVersion','draft-local-v3');
      const response = await fetch('/__recruitment-test', {method:'POST',body:payload,signal:AbortSignal.timeout(15000)});
      const result=await response.json();
      if (!response.ok) return message(response.status===429?'rate':response.status===409?'conflict':response.status===400?'invalid':response.status===413?'size':'network');
      if (result.mode !== 'local-test' || result.validated !== true || result.emailSent !== false) return message('unexpected');
      message(result.duplicate?'duplicate':'tested');
    } catch (e) { message(e.name==='TimeoutError'?'timeout':e instanceof SyntaxError?'unavailable':'network'); }
    finally {busy=false;button.disabled=false;render();}
  });
  if(local)document.querySelector('#fields').disabled=false;
  render();
})();
