(function(){var B=window.PIRACIDADE_BIN||{},T=window.PIRACIDADE_TEMAS||{};
function uri(u){if(!u||u.indexOf('data:')===0)return null;u=u.split('?')[0];var am=u.match(/(\/assets\/[^\s'")]+)$/);if(am)u=am[1];else if(u.indexOf('../assets/')===0)u=u.slice(2);else if(u.indexOf('assets/')===0)u='/'+u;
 if(B[u])return B[u];var m=u.match(/piracidade-temas\/([^\/]+)$/);
 if(m&&T[m[1]])return T[m[1]];return null}
function fixEl(e){if(!e||e.nodeType!==1)return;
 if(e.tagName==='IMG'||e.tagName==='SOURCE'){var s=e.getAttribute('src'),d=uri(s);
  if(d&&s!==d)e.src=d;}
 if(e.tagName==='LINK'){var hf=e.getAttribute('href'),d2=uri(hf);if(d2)e.href=d2;}
 var st=e.getAttribute&&e.getAttribute('style');
 if(st&&st.indexOf('assets/')>-1){var n=st.replace(/url\(['"]?((?:\.\.|https?:\/\/[^/'")]+)?\/?assets\/[^'")]+)['"]?\)/g,
  function(a,p){var d=uri(p);return d?"url('"+d+"')":a;});
  if(n!==st)e.setAttribute('style',n);}}
function scan(r){if(!r||r.nodeType!==1)return;fixEl(r);
 var els=r.querySelectorAll('img,source,link,[style*="assets/"]');
 for(var i=0;i<els.length;i++)fixEl(els[i]);}
function icons(){var head=document.head;if(!head)return;
 [['icon','/favicon-32.png'],['apple-touch-icon','/apple-touch-icon.png']].forEach(function(p){
  if(B[p[1]]&&!head.querySelector('link[rel="'+p[0]+'"]')){
   var l=document.createElement('link');l.rel=p[0];l.href=B[p[1]];head.appendChild(l);}});}
function start(){scan(document.documentElement);icons();
 new MutationObserver(function(ms){ms.forEach(function(m){
  if(m.type==='attributes')fixEl(m.target);
  m.addedNodes&&m.addedNodes.forEach(scan);});})
 .observe(document.documentElement,{childList:true,subtree:true,attributes:true,
  attributeFilter:['src','style','href']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
else start();})();
