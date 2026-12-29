# Home nova — prévia aprovada (Exemplos 20, 23 e barra azul do 12)
Branch loja3/home-previa-aprovada, a partir da main cd16f2c5. NÃO publicada: aguardando conferência do usuário.
- Cabeçalho: barra azul MAIOR do Exemplo 12, logo oficial dentro da barra azul (altura 104px desktop / 80px mobile), menu de editorias, busca e botão Anuncie.
- Desktop (Exemplo 20): anúncio 970x90 marcado, destaque com foto, card "A capivara repórter" (Seu Pira neutro oficial), Mais lidas numerada, Últimas notícias (4 cards), anúncio 728x90, Da região (4 cards) + Mais notícias, Serviço do dia, Enquete, Sua cidade (25 cidades com contador real), clubes, anúncio 970x90, rodapé único em colunas com newsletter.
- Mobile (Exemplo 23): hambúrguer + logo central na barra azul + lupa, abas, destaque foto cheia com título sobre a foto, lista compacta, 2 anúncios 300x250 marcados (3o oculto), Mais notícias, barra inferior de 5 itens.
- Dados reais: assets/piracidade-dados.js (1.001 notícias), cards abrem materia.html?id=..., contadores de piracidade-contadores.js. Sem notícia [EXEMPLO], sem contador 972, sem título duplicado.
- Fotos: assets/home-fotos.js (foto da matéria quando existe no acervo de temas; senão arte de tema da editoria, redimensionadas).
- Publicidade: só espaços marcados "Publicidade" da casa (Anuncie); terceiros continuam ocultos/sem carregar.
- CNAME e ads.txt não tocados. arquivo.html passou a aceitar ?q= da busca da home.
- Ressalvas: "Mais lidas" é seleção editorial das recentes (sem analytics no site); enquete guarda voto só no aparelho; foto de algumas matérias recentes não existe no acervo (usa arte de tema).
