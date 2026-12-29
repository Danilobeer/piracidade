/* PiraCidade — camada corretiva loja3 v3 (29/12/2026)
   Aplica o padrão aprovado a TODAS as páginas em uso sem apagar conteúdo real:
   menu sem corte, sem splash, barra inferior só no mobile, título sem duplicação,
   busca honesta, contadores coerentes, publicidade rotulada sem criativo de
   terceiros em inglês/alarmista nem link vazio, rodapé institucional quando falta.
   ATENÇÃO (receita): iframes de terceiros/Adsterra ficam ocultos nesta branch;
   só publicidade da casa em português, rotulada, com destino real. Reativar
   terceiros exige aprovação do Danilo antes do merge. */
(function(){'use strict';if(window.__piraLoja3)return;window.__piraLoja3=1;
var css=document.createElement('style');css.id='pira-loja3-v3';css.textContent=[
'#intro,.intro-overlay,.splash,#pira-open{display:none!important}',
'@media(min-width:681px){.bottombar{display:none!important}}',
'header nav,header .nav,.nav,.chips,.topbar nav{flex-wrap:wrap!important;overflow:visible!important;white-space:normal!important;max-width:100%}',
'header nav a,.nav a,.chips a,.chips button{white-space:normal!important;flex:0 1 auto}',
'.topbar{flex-wrap:wrap!important}.topbar>*{min-width:0}',
'img[src*="piracidade-logo"]{opacity:1!important;filter:none!important;object-fit:contain}',
'.hero img,.mascot,img[alt*="Seu Pira"]{opacity:1!important;filter:none!important}',
'iframe[src*="adsterra"],iframe[src*="bauval"],iframe[src*="highperformanceformat"],.dp-ad,.dp-native-ad{display:none!important}',
'a[href="//"],a[href=""]{pointer-events:none!important}',
'.pira-loja3-ad{max-width:1080px;margin:18px auto;padding:0 16px}',
'.pira-loja3-ad small{display:block;font:700 11px system-ui;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin-bottom:6px}',
'.pira-loja3-ad a{display:block;border:1px solid #ffffff33;border-radius:14px;padding:16px;text-decoration:none;background:#0a1e4a;color:#fff}',
'.pira-loja3-footer{background:#04102f;color:#dbeafe;padding:28px 16px;margin-top:36px}',
'.pira-loja3-footer .wrap{max-width:1080px;margin:auto;display:flex;gap:18px;flex-wrap:wrap;align-items:center}',
'.pira-loja3-footer img{height:56px;width:auto}.pira-loja3-footer a{color:#7dd3fc;margin-right:14px}',
':focus-visible{outline:3px solid #facc15;outline-offset:2px}',
'@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}'
].join('\n');document.head.appendChild(css);
function fixText(t){return t
 .replace(/Piracicaba \+ 24 cidades da região da região/g,'Piracicaba + 24 cidades da região')
 .replace(/das Piracicaba \+ 24 cidades/g,'de Piracicaba + 24 cidades')
 .replace(/\(total no acervo:\s*\d+\)/g,'')
 .replace(/972 notícias publicadas/g,'notícias da região')
 .replace(/972 notícias/g,'notícias da região');}
document.title=fixText(document.title);
document.querySelectorAll('h1,h2,.muted,.conta,#conta,[class*="conta"]').forEach(function(e){
 if(e.children.length===0)e.textContent=fixText(e.textContent);});
document.querySelectorAll('b').forEach(function(e){if(e.textContent.trim()==='972'){e.textContent='25';var s=e.parentElement&&e.parentElement.querySelector('span');if(s&&/notícia/i.test(s.textContent))s.textContent='cidades da cobertura';}});
document.querySelectorAll('a[href="//"],a[href=""]').forEach(function(a){
 if(/anuncie/i.test(a.textContent)){a.setAttribute('href','/contato.html#anuncie');a.style.pointerEvents='';}
 else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');}});
document.querySelectorAll('.ad-label,[class*="ad-label"]').forEach(function(e){e.style.overflow='visible';e.style.whiteSpace='normal';});
/* Busca honesta: filtra TODOS os cards de notícia da página */
var q=document.querySelector('#q,input[type="search"]');
if(q){var conta=document.querySelector('#conta,.conta');
 q.addEventListener('input',function(){var termo=q.value.trim().toLowerCase();var cards=[].slice.call(document.querySelectorAll('.card.noticia'));
  var n=0;cards.forEach(function(c){var ok=!termo||c.textContent.toLowerCase().indexOf(termo)>-1;c.style.display=ok?'':'none';if(ok)n++;});
  var vazio=document.getElementById('pira-loja3-vazio');
  if(termo&&n===0){if(!vazio){vazio=document.createElement('p');vazio.id='pira-loja3-vazio';vazio.textContent='Nenhum resultado para “'+q.value.trim()+'”. Tente outro termo ou veja as últimas notícias.';var g=document.querySelector('#grid,.grid');if(g)g.after(vazio);}}
  else if(vazio)vazio.remove();
  if(conta&&termo)conta.textContent=n===0?'Nenhum resultado':('Mostrando '+n+' resultado(s) para “'+q.value.trim()+'”');
  if(conta&&!termo)conta.textContent=cards.length+' notícias nesta página';});}
/* Rodapé institucional quando a página não tem */
if(!document.querySelector('footer')&&!/404/.test(location.pathname)){
 var f=document.createElement('footer');f.className='pira-loja3-footer';
 f.innerHTML='<div class="wrap"><a href="/"><img src="/assets/piracidade-logo.webp" alt="PiraCidade"></a><nav><a href="/noticias.html">Notícias</a><a href="/cidades.html">Cidades</a><a href="/esporte.html">Esporte</a><a href="/sobre.html">Sobre</a><a href="/contato.html">Contato</a><a href="/privacidade.html">Privacidade</a><a href="/termos.html">Termos</a></nav><span>© 2026 PiraCidade — Piracicaba e região.</span></div>';
 document.body.appendChild(f);}
})();
