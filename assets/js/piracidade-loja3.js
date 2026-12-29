/* PiraCidade — camada corretiva loja3 v6 (29/12/2026)
   Aplica o padrão aprovado a TODAS as páginas em uso sem apagar conteúdo real:
   menu sem corte, sem splash, barra inferior só no mobile, título sem duplicação,
   busca honesta, publicidade rotulada sem criativo de terceiros em
   inglês/alarmista nem link vazio, rodapé institucional quando falta.
   v6: foco visível no claro e escuro (contorno duplo amarelo+navy),
   contraste Publicidade, skip link, scroll-padding, aria-current, 44px.
   v4: cards de notícia (home e demais páginas) ligam para a página real
   /materia.html?id=<slug> em vez de âncora/modal na home; contadores de
   notícias vêm da fonte única /assets/piracidade-dados.js
   (window.PIRACIDADE_ACERVO / PIRACIDADE_TOTAL = 1001), com total geral e
   recorte por cidade/editoria calculados do mesmo acervo.
   ATENÇÃO (receita): iframes de terceiros/Adsterra ficam ocultos nesta branch;
   só publicidade da casa em português, rotulada, com destino real. Reativar
   terceiros exige aprovação do Danilo antes do merge. */
(function(){'use strict';if(window.__piraLoja3)return;window.__piraLoja3=1;
var css=document.createElement('style');css.id='pira-loja3-v6';css.textContent=[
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
'.pira-loja3-ad small{display:block;font:700 12px system-ui;letter-spacing:.08em;text-transform:uppercase;opacity:1;color:inherit;margin-bottom:6px}',
'.pira-loja3-ad a,.pira-loja3-footer a{display:inline-flex;align-items:center;min-height:44px;padding-top:6px;padding-bottom:6px;box-sizing:border-box}',
'.pira-loja3-ad>a{display:block}',
'.pira-loja3-ad a{display:block;border:1px solid #ffffff33;border-radius:14px;padding:16px;text-decoration:none;background:#0a1e4a;color:#fff}',
'.pira-loja3-footer{background:#04102f;color:#dbeafe;padding:28px 16px;margin-top:36px}',
'.pira-loja3-footer .wrap{max-width:1080px;margin:auto;display:flex;gap:18px;flex-wrap:wrap;align-items:center}',
'.pira-loja3-footer img{height:56px;width:auto}.pira-loja3-footer a{color:#7dd3fc;margin-right:14px}',
'html{scroll-padding-top:96px;scroll-padding-bottom:96px}',
':focus-visible{outline:3px solid #facc15!important;outline-offset:2px;box-shadow:0 0 0 5px #04102f!important}',
'[style*="#0e7fb8" i]{color:#0b6fa3!important}',
'.pira-loja3-skip{position:absolute;left:12px;top:-60px;z-index:9999;background:#04102f;color:#fff;padding:12px 18px;border-radius:0 0 10px 10px;font:700 16px system-ui;text-decoration:underline}',
'.pira-loja3-skip:focus{top:0}',
'@media(max-width:680px){body{padding-bottom:calc(76px + env(safe-area-inset-bottom))}.bottombar{padding-bottom:env(safe-area-inset-bottom)}}',
'a[aria-current="page"]{font-weight:800;text-decoration:underline;text-underline-offset:3px}',
'@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}'
].join('\n');document.head.appendChild(css);
function fixText(t){return t
 .replace(/Piracicaba \+ 24 cidades da região da região/g,'Piracicaba + 24 cidades da região')
 .replace(/das Piracicaba \+ 24 cidades/g,'de Piracicaba + 24 cidades');}
document.title=fixText(document.title);
document.querySelectorAll('h1,h2,.muted,.conta,#conta,[class*="conta"]').forEach(function(e){
 if(e.children.length===0)e.textContent=fixText(e.textContent);});
document.querySelectorAll('a[href="//"],a[href=""]').forEach(function(a){
 if(/anuncie/i.test(a.textContent)){a.setAttribute('href','/contato.html#anuncie');a.style.pointerEvents='';}
 else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');}});
document.querySelectorAll('.ad-label,[class*="ad-label"]').forEach(function(e){e.style.overflow='visible';e.style.whiteSpace='normal';});
/* ---- Cards -> matéria real -------------------------------------------
   Card real: <a class="card noticia" href="/#<slug>"> (modal na home).
   Vira /materia.html?id=<slug>, que lê o mesmo slug de
   assets/piracidade-dados.js. Cards de cidade (href="limeira.html")
   e âncoras de seção (#manchetes, #inicio...) não são tocados. */
/* Ids reais curtos (ex.: iracemapolis-servicos, santa-cruz-camping) e com
   hífen duplo também abrem a matéria; âncoras de seção conhecidas, não. */
var SLUG=/^[a-z0-9]+(?:-+[a-z0-9]+)+$/;
var SECOES={'mais-lidas':1,'ultimas-noticias':1,'sua-cidade':1,'servico-do-dia':1,
 'proximos-jogos':1,'proximo-jogo':1,'leia-tambem':1,'noticias':1,'cidades':1,
 'editorias':1,'clubes':1,'videos':1,'manchetes':1,'inicio':1,'topo':1,
 'contato':1,'anuncie':1,'sobre':1,'arquivo':1};
function slugDeHref(href){
 var m=String(href||'').match(/(?:^|\/)#([a-z0-9][a-z0-9-]*)$/i);
 return(m&&SLUG.test(m[1])&&!SECOES[m[1].toLowerCase()])?m[1]:null;}
function ligarCards(){
 document.querySelectorAll('a.card.noticia[href],a[href^="/#"],a[href^="#"]').forEach(function(a){
  if(a.dataset.loja3Materia)return;
  var slug=slugDeHref(a.getAttribute('href'));
  if(!slug)return;
  a.setAttribute('href','/materia.html?id='+encodeURIComponent(slug));
  a.dataset.loja3Materia='1';});}
/* O modal antigo intercepta o clique nos cards; na captura, a navegação
   para a matéria real vence (respeitando ctrl/cmd/shift e botão do meio). */
document.addEventListener('click',function(ev){
 if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
 var a=ev.target.closest&&ev.target.closest('a[data-loja3-materia]');
 if(!a)return;
 ev.preventDefault();ev.stopPropagation();
 window.location.assign(a.href);},true);
/* ---- Contadores: fonte única assets/piracidade-dados.js -------------- */
var CIDADES=['aguas-de-sao-pedro','analandia','araras','capivari','charqueada',
 'conchal','cordeiropolis','corumbatai','elias-fausto','engenheiro-coelho',
 'ipeuna','iracemapolis','leme','limeira','mombuca','piracicaba',
 'pirassununga','rafard','rio-claro','rio-das-pedras','saltinho',
 'santa-cruz-da-conceicao','santa-gertrudes','santa-maria-da-serra','sao-pedro'];
var EDITORIAS={agricultura:['agricultura'],cultura:['cultura'],
 economia:['economia'],educacao:['educacao'],emprego:['emprego'],
 esporte:['esporte'],eventos:['eventos'],policia:['policia','seguranca-publica'],
 saude:['saude'],transito:['transito'],videos:['videos','video']};
var pagina=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
function slugify(s){return String(s==null?'':(Array.isArray(s)?s.join(' '):s))
 .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function campoContem(valor,chave){
 var v='-'+slugify(valor)+'-';return v.indexOf('-'+chave+'-')>-1;}
function contar(campo,chaves){
 var C=window.PIRACIDADE_CONTADORES;
 if(C){var mapa=(campo==='cidades'?C.cidades:C.editorias)||{};
  if(campo!=='cidades'&&mapa[pagina]!=null)return mapa[pagina];
  var soma=0;chaves.forEach(function(k){soma+=mapa[k]||0;});return soma;}
 var acervo=window.PIRACIDADE_ACERVO||[],n=0;
 acervo.forEach(function(x){
  for(var i=0;i<chaves.length;i++)if(campoContem(x[campo],chaves[i])){n++;break;}});
 return n;}
var RE_CONTA=/(\d[\d.]*)\s*notícia(?:\(s\)|s)?\b/i;
function candidatos(){
 var lista=[];
 document.querySelectorAll('.muted,.meta,.conta,#conta,[class*="conta"],p,.num-card b').forEach(function(e){
  if(e.dataset.loja3Conta||(e.children.length&&e.tagName!=='P'))return;
  var t=e.textContent||'';
  if(RE_CONTA.test(t)||/Mostrando\s+\d+\s+de\s+\d+/i.test(t)||
     (e.tagName==='B'&&/^\s*\d[\d.]*\s*$/.test(t)&&e.parentElement&&
      /notícia/i.test(e.parentElement.textContent)))lista.push(e);});
 return lista;}
function aplicarContadores(){
 var C=window.PIRACIDADE_CONTADORES,acervo=window.PIRACIDADE_ACERVO;
 if(!C&&(!acervo||!acervo.length))return;
 var total=(C&&C.total)||window.PIRACIDADE_TOTAL||acervo.length;
 candidatos().forEach(function(e){
  var t=e.textContent,n=null,m;
  var cardCidade=e.closest&&e.closest('a.card[href$=".html"]');
  if(cardCidade){
   var slugCidade=(cardCidade.getAttribute('href')||'').split('/').pop().replace(/\.html$/,'');
   if(CIDADES.indexOf(slugCidade)>-1)n=contar('cidades',[slugCidade]);
  }else if(/desta cidade/i.test(t)&&CIDADES.indexOf(pagina)>-1){
   n=contar('cidades',[pagina]);
  }else if(EDITORIAS[pagina]&&/publicadas/i.test(t)){
   n=contar('cat',EDITORIAS[pagina]);
  }else if((m=t.match(/Mostrando\s+(\d+)\s+de\s+(\d+)/i))){
   e.textContent=t.replace(/de\s+\d+/i,'de '+total);
   e.dataset.loja3Conta='1';return;
  }else if(RE_CONTA.test(t)||e.tagName==='B'){
   n=total;
  }
  /* Recorte zerado = formato de campo não reconhecido: não inventa 0,
     mantém o texto original para conferência. */
  if(n===null||n===0)return;
  if(e.children.length){
   var walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),node;
   while((node=walker.nextNode())){
    if(/\d[\d.]*\s*notícia/i.test(node.nodeValue)){
     node.nodeValue=node.nodeValue.replace(/\d[\d.]*/,String(n));break;}}
  }else e.textContent=t.replace(/\d[\d.]*/,String(n));
  e.dataset.loja3Conta='1';});}
var dadosPedidos=false;
function garantirDados(){
 if(window.PIRACIDADE_CONTADORES||(window.PIRACIDADE_ACERVO&&window.PIRACIDADE_ACERVO.length)){aplicarContadores();return;}
 if(dadosPedidos||!candidatos().length)return;
 dadosPedidos=true;
 var s=document.createElement('script');
 /* Fase 1 performance: contador usa arquivo leve (~1 KB), nao os 910 KB do acervo. */
 s.src='/assets/piracidade-contadores.js';s.defer=true;
 s.onload=aplicarContadores;
 document.head.appendChild(s);}
/* Busca honesta: filtra TODOS os cards de notícia da página */
var q=document.querySelector('#q,input[type="search"]');
if(q&&!/arquivo\.html$/.test(location.pathname)){var conta=document.querySelector('#conta,.conta');
 function semAcento(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
 q.addEventListener('input',function(){var termo=semAcento(q.value.trim());var cards=[].slice.call(document.querySelectorAll('.card.noticia'));
  var n=0;cards.forEach(function(c){var ok=!termo||semAcento(c.textContent).indexOf(termo)>-1;c.style.display=ok?'':'none';if(ok)n++;});
  var vazio=document.getElementById('pira-loja3-vazio');
  if(termo&&n===0){if(!vazio){vazio=document.createElement('p');vazio.id='pira-loja3-vazio';vazio.textContent='Nenhum resultado para “'+q.value.trim()+'”. Tente outro termo ou veja as últimas notícias.';var g=document.querySelector('#grid,.grid');if(g)g.after(vazio);}}
  else if(vazio)vazio.remove();
  if(conta&&termo)conta.textContent=n===0?'Nenhum resultado':('Mostrando '+n+' resultado(s) para “'+q.value.trim()+'”');
  if(conta&&!termo)conta.textContent=cards.length+' notícias nesta página';});}
/* ---- Acessibilidade: skip link, aria-current, escudo por teclado ---- */
(function(){
 var main=document.querySelector('main,#conteudo,[role="main"]');
 if(main&&!document.querySelector('.pira-loja3-skip,a[href="#conteudo"]')){
  if(!main.id)main.id='conteudo';
  if(!main.hasAttribute('tabindex'))main.setAttribute('tabindex','-1');
  var skip=document.createElement('a');skip.className='pira-loja3-skip';
  skip.href='#'+main.id;skip.textContent='Pular para o conteúdo';
  document.body.insertBefore(skip,document.body.firstChild);}
 var atual=location.pathname.replace(/\/$/,'/index.html');
 document.querySelectorAll('header nav a[href],.nav a[href],.bottombar a[href],.pira-loja3-footer a[href]').forEach(function(a){
  try{if(new URL(a.href).pathname.replace(/\/$/,'/index.html')===atual)a.setAttribute('aria-current','page');}catch(e){}});
 document.querySelectorAll('img[role="button"][tabindex]').forEach(function(img){
  img.addEventListener('keydown',function(ev){
   if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();img.click();}});});
 /* Hambúrguer: aria-controls + Esc fecha e devolve o foco */
 var btn=document.querySelector('button[aria-expanded],button[aria-label*="menu" i],.hamburger,.menu-btn,.btn-menu');
 var nav=document.querySelector('header nav,.nav,nav');
 if(btn&&nav){
  if(!nav.id)nav.id='menu-principal';
  btn.setAttribute('aria-controls',nav.id);
  if(!btn.hasAttribute('aria-expanded'))btn.setAttribute('aria-expanded','false');
  btn.addEventListener('click',function(){setTimeout(function(){
   var aberto=btn.getAttribute('aria-expanded')==='true'||nav.classList.contains('open')||nav.classList.contains('aberto');
   btn.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');},0);});
  document.addEventListener('keydown',function(ev){
   if(ev.key!=='Escape')return;
   if(btn.getAttribute('aria-expanded')==='true'||nav.classList.contains('open')||nav.classList.contains('aberto')){
    btn.click();btn.focus();}});}
 /* Faixa de cidades: aria-label só é anunciado com papel de região/nav */
 document.querySelectorAll('div[aria-label*="cidade" i],div[aria-label*="Cidades"]').forEach(function(e){
  if(!e.getAttribute('role'))e.setAttribute('role','region');});
})();
/* Rodapé institucional quando a página não tem */
if(!document.querySelector('footer')&&!/404/.test(location.pathname)){
 var f=document.createElement('footer');f.className='pira-loja3-footer';
 f.innerHTML='<div class="wrap"><a href="/"><img src="/assets/piracidade-logo.svg" alt="PiraCidade"></a><nav><a href="/noticias.html">Notícias</a><a href="/cidades.html">Cidades</a><a href="/esporte.html">Esporte</a><a href="/sobre.html">Sobre</a><a href="/contato.html">Contato</a><a href="/privacidade.html">Privacidade</a><a href="/termos.html">Termos</a></nav><span>© 2026 PiraCidade — Piracicaba e região.</span></div>';
 document.body.appendChild(f);}
/* Fase 1 performance: imagens fora da dobra em lazy/async; hero prioritario. */
function imagensLeves(){
 var hero=document.querySelector('.hero img,header img');
 if(hero&&!hero.getAttribute('fetchpriority'))hero.setAttribute('fetchpriority','high');
 document.querySelectorAll('img:not([loading])').forEach(function(img){
  if(img===hero||img.closest('header'))return;
  img.setAttribute('loading','lazy');img.setAttribute('decoding','async');});}
ligarCards();garantirDados();imagensLeves();
/* Cards/contadores renderizados depois (home dinâmica) também ligam. */
var pendente=null;
new MutationObserver(function(){
 if(pendente)return;
 pendente=setTimeout(function(){pendente=null;ligarCards();garantirDados();imagensLeves();},150);
}).observe(document.documentElement,{childList:true,subtree:true});
})();
