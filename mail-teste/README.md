# PLIM — app multiplataforma (teste em subdomínio)

**Endereço de teste planejado:** https://teste.piracidade.com.br
(servidor pequeno grátis: GitHub Pages; DNS do subdomínio na Umbler)

Um app só para **Android, iPhone e PC** (PWA instalável, sem loja):
- Android/Chrome: abrir o endereço → **Instalar app** (ou menu ⋮ → Instalar aplicativo).
- iPhone/Safari: abrir → Compartilhar ⬆ → **Adicionar à Tela de Início**.
- PC/Edge: menu … → Aplicativos → Instalar este site como aplicativo.
  PC/Chrome: ícone de instalar na barra de endereço.
Depois de instalado abre em janela própria, com ícone novo, tela cheia,
modo noturno e funcionamento offline do que já carregou.

## Logo novo (modernizado)
Envelope branco sobre azul-marinho do PiraCidade, onda do rio em verde-água,
linha dourada e selo dourado de confirmação. Arquivos em `icons/`
(192/512/maskable/apple-touch) e `logo.svg` vetorial. É o logo do **app de
e-mail**; o logo oficial do portal (sapucaia + Ponte Pênsil) não muda.

## O que é teste x o que falta para e-mail de verdade
- **Teste (este pacote):** tela completa do webmail com mensagens de
  **exemplo marcadas**, funções avançadas clicáveis, instalação multiplataforma.
  Nada sigiloso, nenhum e-mail real entra ou sai daqui.
- **Servidor de e-mail real** (receber/enviar nas 5 caixas) continua dependendo
  da decisão: A) piloto grátis Oracle + relay (cadastro do Danilo),
  B) VPS paga barata, ou C) manter só o ImprovMX atual.
  GitHub Pages hospeda só o app/tela; não roda servidor de e-mail (Stalwart).
- DNS principal e MX do ImprovMX **não** são mexidos pelo subdomínio de teste:
  só entra um CNAME novo `teste` → `danilobeer.github.io`.

## PLIM v3 publicado no teste (28/12/2026)
Melhorias nos arquivos locais (`app/` e `hospedagem-teste/`, idênticos) e
publicadas em https://piracidade.com.br/mail-teste/ (só arquivos de texto
em Danilobeer/piracidade, pasta `mail-teste/`). A integração GitHub só
aceita texto UTF-8, então ícones PNG e screenshots não sobem por ela — e
isso não quebra mais nada: o service worker v3.1 cacheia cada arquivo
sozinho, com catch (um PNG 404 é só pulado, não derruba a instalação como
fazia o `cache.addAll`), o manifest e o head usam `logo.svg` +
`icons/icon-192.svg`/`icon-512.svg`/`maskable-512.svg` (texto, mesma
identidade) para abrir/instalar o máximo possível online, e os PNG
continuam no manifest e no pacote local (onde existem, são usados e
cacheados). Screenshots PNG seguem no manifest para o pacote local; o 404
delas no teste online não bloqueia página nem instalação. Pendência
opcional: Danilo subir os PNG pela web do GitHub (icons/*.png e
screenshots/*.png do pacote) para o ícone/screenshot ricos também online.
Portal "Em breve" sem download, DNS/MX intactos, exemplos marcados, nada
sigiloso.
- **Persistência neste aparelho** (localStorage `plim-*`, migra chaves antigas
  `mail*`): rascunho em edição (`plim-draft`, autosave com debounce),
  rascunhos salvos (`plim-drafts`), etiquetas novas + aplicadas
  (`plim-labels`), regras automáticas reaplicadas ao abrir (`plim-rules`),
  bloqueados (`plim-blocked`), modo noturno (`plim-dark`) e preferências
  (`plim-prefs`: compacta, 2FA, automações).
- **Atalhos** (documentados em Configurações › Atalhos de teclado):
  `C` escrever · `R` responder · `J`/`K` navegar · `Enter` abrir focado ·
  `S` estrela · `U` não lido · `E` arquivar · `L` etiquetar · `#` lixeira ·
  `/` buscar · `?` ajuda · `Esc` fechar. Valem fora de campos, sem Ctrl/Alt.
- **Acessibilidade**: link "pular para a lista", aria-labels/pressed/current,
  switches `role=switch`, diálogos rotulados, foco visível coral, foco volta
  a quem abriu, contraste do texto secundário ≥ 7,9:1, `prefers-reduced-motion`
  e `forced-colors` respeitados, alvos de toque ≥ 36px.
- **Desempenho**: ícone Apple saiu do HTML embutido (~51 KB) para arquivo
  cacheável; busca com debounce; `content-visibility` na lista.
- **PWA v3.1**: service worker `plim-v3.1` tolerante a ícone ausente
  (cache individual com catch; página rede-primeiro, ícones
  cache-primeiro), nova versão espera e a página mostra faixa
  "Nova versão do PLIM disponível — Atualizar agora"; manifest com `id`,
  screenshots, atalho Rascunhos e `launch_handler`; atalhos `#escrever`,
  `#entrada` e `#rascunhos` funcionam de verdade.
