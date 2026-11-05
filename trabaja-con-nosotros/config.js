// Owner decision pending. Keep required until explicitly approved otherwise.
// Allowed policies: required (initial photo), later (request it after first contact).
(() => {
  // Public hosts always stay informational. ?revision=1 previews that same state locally.
  const localTestMode=typeof location!=='undefined'&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&!new URLSearchParams(location.search).has('revision');
  const config=Object.freeze({photoPolicy:'required',localTestMode});
  if(typeof module!=='undefined'&&module.exports)module.exports=config;
  else window.recruitmentConfig=config;
})();
