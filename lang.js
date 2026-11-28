// ?lang=en 或瀏覽器語言非中文 → 英文
(function(){var q=new URLSearchParams(location.search).get('lang');var en=q?q==='en':!/^zh/i.test(navigator.language||'');if(en)document.body.classList.add('en');
document.querySelectorAll('[data-toggle]').forEach(function(a){a.onclick=function(e){e.preventDefault();document.body.classList.toggle('en')}})})();
