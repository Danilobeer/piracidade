# PiraCidade — inventário e correções loja3 (branch, 29/12/2026)

Base: main 8be263439c27f8d6efe97b011b1bb7bdf51181b1. Backup: backup-antes-loja3-2026-12-29.
Trabalho só nesta branch; nada publicado na main sem conferência do Salvaltion e do Danilo.

## Inventário do repositório (raiz: 60 itens; 51 páginas HTML)
- Home/institucionais: index, noticias, cidades, sobre, contato, privacidade, termos, 404
- Editorias: agricultura, cultura, economia, educacao, emprego, esporte, eventos, policia, saude, transito, videos, giro-de-domingo, radar-de-prazos
- Cidades (25): aguas-de-sao-pedro, analandia, araras, capivari, charqueada, conchal, cordeiropolis, corumbatai, elias-fausto, engenheiro-coelho, ipeuna, iracemapolis, leme, limeira, mombuca, piracicaba, pirassununga, rafard, rio-claro, rio-das-pedras, saltinho, santa-cruz-da-conceicao, santa-gertrudes, santa-maria-da-serra, sao-pedro
- Clubes (abas exclusivas): xv, inter-de-limeira, capivariano, uniao-sao-joao, velo-clube
- Infra (preservados, não tocar): CNAME, ads.txt, robots.txt, sitemap.xml, sw.js, favicon.svg, README.md, mail-teste/, assets/ (css, js, dados do acervo, logos, temas)

## O que faltava na adaptação local (só 10 HTML)
42 páginas reais não estavam na adaptação: todas as 25 cidades, 11 editorias/serviços
(agricultura, cultura, economia, educacao, emprego, esporte, eventos, policia, saude,
transito, videos), giro-de-domingo, radar-de-prazos e os clubes inter-de-limeira,
capivariano, uniao-sao-joao, velo-clube. A adaptação tinha materia.html, que não existe
no repo. Nenhuma página em uso foi apagada; CNAME e ads.txt intactos.

## Como o padrão foi aplicado a todas
- 42 páginas já incluem assets/js/dp-adsterra.js: ele agora carrega
  assets/js/piracidade-loja3.js (camada v3) — menu/chips sem corte, sem splash,
  barra inferior só até 680px, título sem duplicação, busca honesta em todos os
  cards com estado vazio, contadores sem "972"/"total no acervo" incoerente,
  links vazios removidos (Anuncie -> contato.html#anuncie), rodapé institucional
  quando falta, logo/mascote nítidos, foco visível e prefers-reduced-motion.
- Clubes (5) + 404 + giro-de-domingo + radar-de-prazos não incluíam o script:
  passaram a incluir piracidade-loja3.js direto. Clubes ganharam logo oficial no
  topo, menu do portal (Início/Notícias/Cidades/Esporte + os 5 clubes + cidade),
  2 espaços de publicidade marcados "Publicidade" com destino real, mantendo
  notícias/próximos jogos/história reais já existentes, sem inventar placar e
  sem mascote com camisa de clube. XV: removida a seção Imprensa com notas
  internas públicas (checklist/releases reservados/grupo de WhatsApp).
- Esporte já tinha a grade "Clubes da região" ligando os 5 clubes.

## Publicidade — decisão para o Danilo aprovar antes do merge
A camada v3 oculta iframes de terceiros/Adsterra (criativos em inglês alarmista/
streaming com link vazio) e mantém só publicidade da casa em português, rotulada.
Isso mexe em receita: reativar terceiros só com política de criativos em português,
sem alarmismo, e aprovação do Danilo.

## Pendências estruturais (não fingir resolvido)
- index.html tem 4.590.164 bytes e o conector GitHub não entrega o conteúdo
  ("too large to display"); não foi editada às cegas. Home/modal/arquivo além de
  57 dependem dos dados embutidos nela: matéria em página própria e paginação do
  acervo inteiro exigem extrair esse acervo para um arquivo de dados versionado
  (ou acesso de edição que leia o arquivo inteiro) e só então gerar materia.html
  ligada aos dados reais — nunca às notícias [EXEMPLO] da adaptação local.
- Conferir visualmente desktop 1920px e mobile antes do merge; usuário quer ver
  o PDF dos exemplos primeiro.
