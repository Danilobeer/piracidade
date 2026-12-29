# PiraCidade Mail — app multiplataforma (teste em subdomínio)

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
