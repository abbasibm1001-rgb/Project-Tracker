(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  }
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  var KEY='pt-install-dismissed',deferred=null;
  function dismissed(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function hide(remember){var b=document.getElementById('install');if(b)b.remove();if(remember){try{localStorage.setItem(KEY,'1')}catch(e){}}}
  function show(html,btn,onGo){
    if(standalone||dismissed()||document.getElementById('install'))return;
    var d=document.createElement('div');d.id='install';
    d.innerHTML='<span>'+html+'</span>'+(btn?'<button class="go">'+btn+'</button>':'')+'<button class="no" aria-label="Close">Not now</button>';
    document.body.appendChild(d);
    var go=d.querySelector('.go');if(go)go.onclick=onGo;
    d.querySelector('.no').onclick=function(){hide(true)};
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    show('Install this app on your device','Install',function(){deferred.prompt();deferred.userChoice.then(function(){hide(false);deferred=null})});
  });
  window.addEventListener('appinstalled',function(){hide(false)});
  var ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua)&&!standalone){
    show('To install: tap the Share button, then Add to Home Screen.',null,null);
  }
})();
