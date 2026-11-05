(() => {
  'use strict';
  // Local dictionaries only. Same storage key as the homepage; never store form data.
  const translations = {
    '.skip':'Skip to content', '.header-link':'Information <span aria-hidden="true">↗</span>',
    '.recruitment-intro .eyebrow':'MASSAGE & FACIAL CARE · ENSENADA',
    '#vacante':'We’re hiring a<br>massage therapist.<br><em>Part-time.</em>',
    '.recruitment-intro > p:not([class])':'Become part of our team.',
    '.experience':'The owner has 27 years of experience teaching massage in several countries.',
    '.recruitment-intro .button':'View information <span aria-hidden="true">↗</span>',
    '.benefits article:nth-child(1) h2':'Free training',
    '.benefits article:nth-child(1) p':'Two days of free training to help you learn.',
    '.benefits article:nth-child(2) h2':'Guaranteed pay',
    '.benefits article:nth-child(2) p':'Plus generous tips from tourists with high spending power.',
    '.benefits article:nth-child(3) h2':'Professional environment',
    '.benefits article:nth-child(3) p':'Join the Massage & Facial Care team in Ensenada.',
    '.details > .eyebrow':'YOUR NEXT STEP', '.details > h2':'Your next chapter<br>starts here.',
    '.schedule h3':'Work schedule',
    '.schedule li:nth-child(1)':'<strong>3 to 4 days per week</strong>',
    '.details > h3':'Interested in this position?',
    '.details > h3 + p':'This informational page is under review. It does not request personal information or receive applications.',
    '.details > h3 + p + p':'This preview does not replace the intake channel used by the current advertisement.',
    '.clarification':'This is a job opening. The two-day training is free.',
    '.form-card > .eyebrow':'WE’D LIKE TO MEET YOU', '.form-card > h2':'About this opening',
    '.form-intro':'Informational version for review.<br>Do not enter or send personal information.',
    '#mode-notice':'The form is not enabled yet. Visiting this page does not register an application.',
    'legend':'Application details',
    'label[for=name]':'Full name <span aria-hidden="true">*</span>',
    'label[for=phone]':'Phone number <span aria-hidden="true">*</span>',
    'label[for=photo]':'Upload your photograph <span aria-hidden="true">*</span>',
    '#photo-help':'JPG or PNG · up to 16 MB and 48 megapixels.<br>We automatically reduce your photo. If it is HEIC, export it as JPG.',
    '#choose-photo':'Select photograph',
    'label[for=website]':'Leave this field empty',
    '.consent span':'I have read the <a href="#privacidad">privacy notice under review</a> and consent to the processing of my name, phone number and photograph to evaluate my application and contact me about this position.',
    '#thanks-title':'Your next step', '.thanks-panel > div > p:not([class])':'Explore an opportunity to join<br>Massage & Facial Care.',
    '.privacy > .eyebrow':'YOUR DATA MATTERS', '.privacy h2':'Privacy notice · draft for review',
    '.privacy p:nth-of-type(2)':'The proposal for future intake includes a name, phone number and photograph solely to evaluate applications and contact interested people. A photograph remains required in the proposal, pending the owner’s final decision; it would not be published on this website.',
    '.privacy p:nth-of-type(3)':'This informational version does not collect application details or photographs and does not email applications. This text is a draft, not an approved notice for accepting applications. In the future live service, email providers and the recipient’s mailbox may retain messages and attachments.',
    '.privacy p:nth-of-type(4)':'Before real applications are enabled, the data controller must confirm their legal name and address, the procedure for exercising access, rectification, cancellation and objection rights (ARCO), consent withdrawal, the providers involved and the retention and deletion period. Proposed privacy contact: spatherapy@hotmail.com. The proposed 90-day deletion period has NOT been approved. This draft will be replaced with an approved, dated notice.',
    'footer > p':'Ensenada, Baja California'
  };
  const attributes = [
    ['.brand','aria-label','Massage & Facial Care, home'],
    ['.benefits','aria-label','Benefits of the position'],['.application','aria-label','Schedule and application'],
    ['.hero-reviewed > img','alt','Detail of a massage session from Ilse’s artwork.'],
    ['.thanks-panel > img','alt','Flowers and towels from the Massage & Facial Care advertisement.'],
    ['#phone','placeholder','E.g. +52 646 123 4567'],
    ['meta[name=description]','content','Part-time massage therapist opening in Ensenada. Two days of free training, guaranteed pay and tips. Massage & Facial Care.']
  ];
  const messages = {
    nofile:['Ninguna fotografía seleccionada.','No photograph selected.'],
    disabled:['Vista previa. La recepción de solicitudes todavía no está habilitada.','Preview. Applications are not yet open.'],
    local:['MODO DE PRUEBA LOCAL · Usa datos ficticios. No se envían correos ni se guardan fotografías.','LOCAL TEST MODE · Use fictitious data. No emails are sent and no photographs are saved.'],
    submit:['Revisar solicitud de prueba','Check test application'],loading:['Revisando…','Checking…'],
    name:['Escribe tu nombre completo (de 2 a 120 caracteres).','Enter your full name (2 to 120 characters).'],
    phone:['Escribe un teléfono de 10 a 15 dígitos, con lada si corresponde.','Enter a phone number with 10 to 15 digits, including country/area code if applicable.'],
    consent:['Debes leer y aceptar el aviso para continuar.','Read and accept the privacy notice to continue.'],
    photo:['Selecciona tu fotografía.','Select your photograph.'],type:['Selecciona un archivo JPG o PNG. No se acepta HEIC, SVG ni GIF.','Select a JPG or PNG file. HEIC, SVG and GIF are not accepted.'],
    size:['Elige una foto de hasta 16 MB. Si no se puede reducir, elige una más pequeña.','Choose a photo up to 16 MB. If it cannot be reduced, choose a smaller one.'],
    pixels:['Elige una foto más pequeña (hasta 48 megapíxeles). En navegadores antiguos, reduce a 12 megapíxeles.','Choose a smaller photo (up to 48 megapixels). In older browsers, reduce it to 12 megapixels.'],
    corrupt:['El archivo no contiene una imagen válida o está dañado.','The file does not contain a valid image or is damaged.'],
    processing:['No pudimos procesar la foto. Elige una más pequeña e inténtalo de nuevo; tus datos siguen aquí.','We could not process the photo. Choose a smaller one and try again; your details are still here.'],
    tested:['Prueba local completada: los datos y la imagen pasaron la validación. NO se envió correo ni se recibió una postulación real.','Local test completed: the details and image passed validation. NO email was sent and no real application was received.'],
    duplicate:['Prueba local ya validada. No se envió correo ni se creó una postulación real.','This local test was already validated. No email was sent and no real application was created.'],
    accepted:['El servicio de correo aceptó tu solicitud. Esto no confirma su entrega al buzón ni una contratación.','The email service accepted your application. This does not confirm inbox delivery or employment.'],
    unavailable:['El adaptador local no está disponible. Abre la página con el servidor de pruebas indicado en la entrega.','The local test adapter is unavailable. Open this page using the preview server described in the handoff.'],
    network:['No se confirmó la recepción. Tus datos siguen aquí; puedes volver a intentarlo.','Receipt was not confirmed. Your details are still here; you can try again.'],
    timeout:['La prueba tardó demasiado. Tus datos siguen aquí; puedes volver a intentarlo.','The test took too long. Your details are still here; you can try again.'],
    rate:['Demasiados intentos. Espera un minuto.','Too many attempts. Please wait a minute.'],
    conflict:['La solicitud cambió durante un reintento. Revisa los datos e intenta nuevamente.','The application changed during a retry. Review your details and try again.'],
    invalid:['No se pudo validar la solicitud. Revisa los datos y la fotografía.','The application could not be validated. Check your details and photograph.'],
    unexpected:['Respuesta no reconocida. No se confirmó ningún envío.','Unrecognized response. No submission was confirmed.']
  };
  const originals=Object.entries(translations).map(([selector,en])=>{const el=document.querySelector(selector);if(!el)throw Error('Missing translation selector: '+selector);return {el,es:el.innerHTML,en};});
  const attrs=attributes.map(([selector,attr,en])=>{const el=document.querySelector(selector);return {el,attr,en,es:el.getAttribute(attr)};});
  let language='es';try{const saved=localStorage.getItem('language');if(saved==='en'||saved==='es')language=saved;}catch{}
  function t(key){
    if(key==='tested'&&window.recruitmentConfig?.photoPolicy==='later')return language==='en'?'Local test completed: your details passed validation. NO email was sent and no real application was received.':'Prueba local completada: los datos pasaron la validación. NO se envió correo ni se recibió una postulación real.';
    return messages[key]?.[language==='en'?1:0] || messages.unexpected[language==='en'?1:0];
  }
  function apply(){
    document.documentElement.lang=language;document.title=language==='en'?'Work with us | Massage & Facial Care':'Trabaja con nosotros | Massage & Facial Care';
    originals.forEach(item=>{item.el.innerHTML=item[language];});attrs.forEach(item=>item.el.setAttribute(item.attr,item[language]));
    // Preserve the existing synthetic-only local form without exposing it on public hosts.
    const localTest=window.recruitmentConfig?.localTestMode===true;
    document.querySelector('.details .email').hidden=!localTest;
    if(localTest){
      const localCopy={
        '.header-link':['Postúlate aquí ↗','Apply here ↗'],
        '.recruitment-intro .button':['Quiero postularme ↗','I want to apply ↗'],
        '.details > h3 + p':['Comparte tu nombre completo, número de teléfono y fotografía para postularte.','Share your full name, phone number and photograph to apply.'],
        '.details > h3 + p + p':['La recepción de solicitudes será por correo electrónico, no por mensajes de texto.','Applications will be received by email, not by text message.'],
        '.form-card > h2':['Postúlate aquí','Apply here'],
        '.form-intro':['Prueba local: utiliza solamente datos ficticios y fotografías sintéticas. Todos los campos son obligatorios.','Local test: use only fictitious details and synthetic photographs. All fields are required.'],
        '.privacy p:nth-of-type(3)':['En la prueba local, utiliza únicamente datos ficticios e imágenes sintéticas. No se envían correos ni se guardan fotografías; se validan temporalmente en memoria.','In the local test, use only fictitious details and synthetic images. No emails are sent or photographs saved; they are validated temporarily in memory.']
      };
      Object.entries(localCopy).forEach(([selector,copy])=>document.querySelector(selector).textContent=copy[language==='en'?1:0]);
    }
    const later=window.recruitmentConfig?.photoPolicy==='later';
    document.querySelector('#photo').required=!later;document.querySelector('#photo').disabled=later;
    for(const selector of ['label[for=photo]','.upload','#photo-error']){document.querySelector(selector).hidden=later;document.querySelector(selector).style.display=later?'none':'';}
    if(later&&localTest){
      const en=language==='en';
      document.querySelector('.form-intro').textContent=en?'Share your name and phone number. All fields shown are required.':'Comparte tu nombre y teléfono. Los campos mostrados son obligatorios.';
      document.querySelector('.details > h3 + p').textContent=en?'Share your name and phone number to apply.':'Comparte tu nombre y teléfono para postularte.';
      document.querySelector('.consent span').innerHTML=en?'I have read the <a href="#privacidad">privacy notice under review</a> and consent to the use of my name and phone number to evaluate my application and contact me about this position.':'He leído el <a href="#privacidad">aviso de privacidad en revisión</a> y acepto el uso de mi nombre y teléfono para evaluar mi postulación y contactarme sobre esta vacante.';
      document.querySelector('.privacy p:nth-of-type(2)').textContent=en?'Massage & Facial Care will use your name and phone number only to evaluate this job application and contact you. No photograph is collected at this stage; any later request must explain its purpose and privacy terms.':'Massage & Facial Care utilizará tu nombre y teléfono únicamente para evaluar esta postulación laboral y contactarte. No se recaba fotografía en esta etapa; cualquier solicitud posterior deberá explicar su finalidad y condiciones de privacidad.';
    }
    const toggle=document.querySelector('#language-toggle');toggle.textContent=language==='es'?'EN':'ES';toggle.lang=language==='es'?'en':'es';toggle.setAttribute('aria-label',language==='es'?'Switch to English':'Cambiar a español');
    try{localStorage.setItem('language',language);}catch{}
    document.dispatchEvent(new CustomEvent('languagechange',{detail:{language}}));
  }
  window.recruitmentI18n={t,get language(){return language;}};
  document.querySelector('#language-toggle').addEventListener('click',()=>{language=language==='es'?'en':'es';apply();});
  window.addEventListener('storage',event=>{if(event.key==='language'&&['es','en'].includes(event.newValue)){language=event.newValue;apply();}});
  apply();
})();
