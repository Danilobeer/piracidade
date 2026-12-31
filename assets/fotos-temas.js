/* PiraCidade 31/12/2026: foto por matéria com TRAVA anti-repetição por página.
   - Resolve data-tema/data-img pelo mapa de temas; fallback por palavra-chave.
   - Se a foto resolvida já foi usada nesta página, gira para outra foto
     ilustrativa do mesmo assunto ainda não usada (nunca repete na página
     enquanto houver foto livre no acervo).
   - Card de matéria sem foto ganha foto ilustrativa pelo título/categoria.
   - Mascote/repórter nunca entra como foto de matéria. */
(function(){var T=window.PIRACIDADE_TEMAS||{};
var FB=[[/camara|sessao|orcamento|credito|iptu|refis|prefeitura|vereador/,'camara-municipal.webp'],[/procon|atendimento|poupatempo|servico/,'piracicaba-poupatempo-movel.webp'],[/carnaval|festa|show|virada|bloco/,'festa-show.webp'],[/xv|futebol|estadio|esporte|volei|atleta/,'estadio-futebol.webp'],[/saude|ubs|vacina|dengue|hospital|idoso/,'ubs.webp'],[/escola|educacao|sala|aluno|creche/,'sala-aula.webp'],[/policia|viatura|preso|droga|furto|roubo|crime/,'viatura.webp'],[/transito|carro|rodovia|acidente|moto|onibus/,'rodovia.webp'],[/chuva|temporal|enchente|alagamento/,'chuva-alagamento.webp'],[/calor|alerta-vermelho|temperatura|onda-de-calor/,'bib-tempo-calor-tempestade-01.webp'],[/velhinhos|idosos|covid/,'bib-moradia-condominio-idosos-01.webp'],[/piscina|parque|lago/,'parque-lago.webp'],[/estrada|patrolamento|desvio|sp191|sp-191/,'bib-transito-rodovia-01.webp'],[/comercio|loja|mercado|economia|empresa|fabrica|industria|emprego|vaga/,'comercio.webp'],[/rio|ponte|cachoeira/,'rio-ponte.webp'],[/praca|centro|natal/,'praca-centro-historico.webp'],[/agro|cana|fazenda|produtor|gado/,'canavial.webp'],[/serra|trilha|turismo/,'serra-cidade.webp'],[/igreja|padre|missa/,'igreja-praca.webp'],[/cultura|teatro|museu|arte|bordado|danca/,'cultura-danca.webp'],[/coleta|lixo|cacareco/,'coleta.webp'],[/obra|pavimentacao|drenagem|reforma/,'pavimentacao.webp'],[/concurso|alistamento|militar/,'biblioteca.webp'],[/casa|moradia|condominio/,'bib-moradia-condominio-idosos-01.webp']];
/* Grupos de fotos ilustrativas equivalentes por assunto (rotação anti-repetição) */
var GRUPOS=[
[/camara|sessao|orcamento|credito|iptu|refis|prefeitura|vereador|economia|inadimplencia|banco/,['camara-municipal.webp','economia-papel.webp','comercio.webp','comercio-calcada.webp','mercado.webp','praca-centro-historico.webp','bib-cidade-avenida-rio-01.webp','rua-bairro.webp','rua-bairro-2.webp','rua-carros.webp']],
[/saude|ubs|vacina|dengue|hospital|idoso|clinica/,['ubs.webp','bib-saude-clinica-01.webp','ambulancia.webp','ambulancia-cena.webp','vacinacao.webp','saude-cadeira-rodas.webp','bib-moradia-condominio-idosos-01.webp']],
[/policia|viatura|preso|droga|furto|roubo|crime|operacao/,['viatura.webp','policial-noite-rua.webp','bib-policial-operacao-rua-01.webp','bib-policial-motos-recuperadas-01.webp','bib-policial-terreno-baldio-01.webp','rio-claro-viatura-gcm.webp']],
[/escola|educacao|aluno|creche|concurso|biblioteca/,['sala-aula.webp','criancas-escola.webp','bib-educacao-escola-municipal-01.webp','biblioteca.webp','formatura.webp','qualifica-sp-cursos.webp']],
[/chuva|temporal|enchente|alagamento|calor|clima/,['chuva-alagamento.webp','bib-tempo-calor-tempestade-01.webp','calor-sombra.webp','deslizamento-arvores.webp','corrego-verde.webp']],
[/festa|carnaval|show|cultura|teatro|natal|evento/,['festa-show.webp','festa-fogos.webp','palco-festa.webp','cultura-danca.webp','teatro-palco.webp','teatro.webp','bib-cultura-teatro-praca-01.webp','praca-natal.webp','feira-gastronomica.webp','museu.webp']],
[/esporte|futebol|estadio|volei|atleta|quadra/,['estadio-futebol.webp','estadio.webp','esporte-pista.webp','quadra.webp','piscina.webp']],
[/transito|rodovia|estrada|carro|moto|onibus|acidente/,['rodovia.webp','bib-transito-rodovia-01.webp','rua-carros.webp','acidente-carro-noite.webp','onibus.webp','pavimentacao.webp']],
[/comercio|loja|mercado|empresa|fabrica|industria|emprego/,['comercio.webp','comercio-calcada.webp','mercado.webp','fabrica.webp','feira-empregos.webp','feira-produtor.webp','bib-industria-baterias-01.webp']],
[/rio|ponte|praca|parque|serra|turismo|cidade|bairro/,['rio-ponte.webp','praca-centro-historico.webp','praca-pessoas.webp','parque-lago.webp','serra-cidade.webp','bib-cidade-avenida-rio-01.webp','bib-cidade-praca-reforma-01.webp','igreja-praca.webp','corrego-verde.webp','rua-bairro.webp','rua-bairro-2.webp','patrimonio-usina.webp','pirassununga-rio-cachoeira-emas.webp']],
[/agro|cana|fazenda|produtor|gado|trator/,['canavial.webp','agro-produtor-rio.webp','bib-agro-bezerras-01.webp','gado.webp','trator.webp','laranjal.webp','feira-produtor.webp']],
[/obra|drenagem|reforma|coleta|lixo/,['pavimentacao.webp','bib-obras-drenagem-01.webp','bib-cidade-praca-reforma-01.webp','coleta.webp','bib-cidade-cacareco-coleta-01.webp']]
];
var TODAS=Object.keys(T);
function norm(x){return (x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function uri(k){if(!k)return null;if(T[k])return T[k];for(var i=0;i<FB.length;i++)if(FB[i][0].test(k)&&T[FB[i][1]])return T[FB[i][1]];return T['bib-cidade-avenida-rio-01.webp']||null}
function grupoDe(txt){for(var i=0;i<GRUPOS.length;i++)if(GRUPOS[i][0].test(txt))return GRUPOS[i][1];return GRUPOS[9][1]}
var usadas={};
function escolher(chave,contexto){
  var u=uri(chave);
  if(u&&!usadas[u]){usadas[u]=1;return u}
  var pool=grupoDe(norm((chave||'')+' '+(contexto||'')));
  for(var i=0;i<pool.length;i++){if(T[pool[i]]&&!usadas[T[pool[i]]]){usadas[T[pool[i]]]=1;return T[pool[i]]}}
  for(var j=0;j<TODAS.length;j++){if(!usadas[T[TODAS[j]]]){usadas[T[TODAS[j]]]=1;return T[TODAS[j]]}}
  return u; /* acervo esgotado na página: mantém a resolvida */
}
function tituloDe(el){var h=el&&el.querySelector&&el.querySelector('h2,h3');return h?h.textContent:''}
function run(){
  usadas={};
  /* 1) cards sem foto ganham foto ilustrativa (antes de resolver, p/ entrar na trava) */
  document.querySelectorAll('article.card,article.destaque').forEach(function(a){
    if(a.querySelector('img,figure.card-img,.foto'))return;
    var link=a.querySelector('h2 a,h3 a');
    var fig=document.createElement(link?'a':'div');
    fig.className='foto';fig.setAttribute('aria-hidden','true');fig.tabIndex=-1;
    if(link)fig.href=link.href;
    var im=document.createElement('img');im.alt='';im.loading='lazy';im.decoding='async';
    im.setAttribute('data-tema','');im.setAttribute('data-auto-foto','1');
    fig.appendChild(im);a.insertBefore(fig,a.firstChild);
  });
  /* 2) resolve todas as fotos de matéria em ordem, sem repetir na página */
  /* pira-fix-ordem 31/12: topo da home primeiro, arquivo depois (sem repetir foto no visível) */
  document.querySelectorAll('a.card[data-img]').forEach(function(a){
    var u=escolher(a.getAttribute('data-img'),tituloDe(a));
    if(u){a.style.setProperty('background-image','url('+u+')','important');a.style.setProperty('background-size','cover','important');a.style.setProperty('background-position','center','important')}
  });
  document.querySelectorAll('img[data-tema]').forEach(function(im){
    var card=im.closest('article')||im.parentElement;
    var u=escolher(im.getAttribute('data-tema'),tituloDe(card));
    if(u){im.src=u;im.style.objectFit='cover';im.style.width='100%';im.style.height='100%'}
  });
  document.querySelectorAll('figure.card-img,.card-img').forEach(function(fg){
    var host=fg.closest('[data-img]');var chave=fg.getAttribute('data-img')||(host&&host.getAttribute('data-img'));
    if(!chave&&!host)return;
    var u=escolher(chave,tituloDe(host));
    if(u){fg.style.backgroundImage='url('+u+')';fg.style.backgroundSize='cover';fg.style.backgroundPosition='center'}
  });
  var slug=(location.pathname.split('/').pop()||'').replace('.html','');
  var CIDADES={'piracicaba':'rio-ponte.webp','limeira':'bib-cidade-avenida-rio-01.webp','rio-claro':'praca-centro-historico.webp','araras':'praca-pessoas.webp','sao-pedro':'serra-cidade.webp','aguas-de-sao-pedro':'parque-lago.webp','analandia':'serra-cidade.webp','capivari':'rio-ponte.webp','charqueada':'corrego-verde.webp','conchal':'rua-bairro.webp','cordeiropolis':'praca-centro-historico.webp','corumbatai':'estrada-terra-mata.webp','elias-fausto':'rua-bairro-2.webp','engenheiro-coelho':'canavial.webp','ipeuna':'serra-cidade.webp','iracemapolis':'praca-pessoas.webp','leme':'bib-cidade-avenida-rio-01.webp','mombuca':'rua-bairro.webp','pirassununga':'pirassununga-rio-cachoeira-emas.webp','rafard':'praca-centro-historico.webp','rio-das-pedras':'rio-ponte.webp','saltinho':'corrego-verde.webp','santa-cruz-da-conceicao':'igreja-praca.webp','santa-gertrudes':'praca-pessoas.webp','santa-maria-da-serra':'serra-cidade.webp'};
  var hero=document.querySelector('.hero-cidades');
  if(hero&&CIDADES[slug]&&T[CIDADES[slug]]){hero.style.backgroundImage='linear-gradient(100deg,rgba(238,246,253,.94) 0%,rgba(238,246,253,.82) 48%,rgba(238,246,253,.25) 100%),url('+T[CIDADES[slug]]+')';hero.style.backgroundSize='cover';hero.style.backgroundPosition='center right'}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
