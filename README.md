# Zequinha Refrigeração — site em HTML

Extraia todo o ZIP e abra index.html no navegador com JavaScript habilitado. Preserve as pastas. Não há instalação, compilação, servidor de aplicação ou dependências externas. Se o navegador bloquear arquivos locais, use a extensão Live Server do VS Code ou uma hospedagem estática.

## Onde editar

Abra a pasta no VS Code. Salve em UTF-8 e recarregue o navegador após cada alteração. Nos arquivos de dados, preserve aspas, vírgulas e colchetes. Nunca inclua senhas ou chaves privadas.

- index.html, estoque.html, historia.html, sobre.html, experiencia.html e contato.html são as páginas. Edite os textos específicos, títulos e descrições diretamente nelas. A navegação e o rodapé estão repetidos nas seis páginas.
- dados/empresa.js contém contact, intro, principles, identity e gallery. Em contact preencha whatsapp com 55 + DDD + número, somente dígitos. Mantenha um espaço no fim de message para receber o assunto. Informe telefone com DDD em phone, email, endereço completo em address, horário em hours, URLs completas com HTTPS em instagram, facebook e market, e CNPJ em cnpj. Use null sem aspas para ocultar uma rede social ausente. Sem WhatsApp, os atalhos direcionam à página de contato. O endereço gera o link do Google Maps.
- Complete Missão, Visão, Valores, Equipe e Estrutura em identity. Revise o propósito em sobre.html e os serviços apresentados. Na lista gallery, troque cada caminho vazio por algo como "imagens/empresa/fachada.webp". Remova as entradas de mockups do manual se desejar.
- dados/historia.js contém milestones. Duplique cada objeto com date, title, text e photo em ordem cronológica. Use "imagens/historia/fundacao.webp" ou "" se não houver foto. Substitua em historia.html o aviso de confirmação sobre fundação. Os 30 anos indicam o marco do selo oficial. Para alterar o contador, edite o número em .years em index.html e experiencia.html. Confira também os textos e o selo.
- A abertura usa imagens/empresa/estrada.webp, cena ilustrativa gerada por IA. Substitua por uma foto autorizada 16:9 com destaque à direita. Após a troca, remova a legenda “Imagem ilustrativa” de index.html e verifique o recorte no celular. A mesma imagem é usada para compartilhamento.
- css/site.css concentra a identidade visual, responsividade e animações. js/site.js controla navegação, galeria, contatos e cronologia. js/catalogo.js controla pesquisa, filtros e detalhes. Fontes e ícones incluem licenças locais.

## Catálogo

Em dados/produtos.js substitua os quatro exemplos. Cada objeto representa um item. Duplique ou remova objetos completos, separados por vírgula. Use id exclusivo, nome, categoria, marca, modelo, descricao, especificacoes e fotos. Exemplo de formato para os campos de imagem e detalhes técnicos:

```js
fotos: ["imagens/produtos/frente.webp", "imagens/produtos/lateral.webp"],
especificacoes: { "Referência": "Código da peça", "Aplicação": "Modelo compatível" },
```

Use imagens 1200 × 750 px. A primeira será capa. Em preco use número com ponto decimal ou null para ocultar. Em status use "Disponível", "Indisponível" ou "Sob consulta". A categoria cria o filtro. Em url cole o anúncio HTTPS do Mercado Livre ou mantenha "" para consulta pelo WhatsApp. O campo market em dados/empresa.js é o link da loja. Use destaque: true nos itens da abertura, que exibe os três primeiros destaques. Use exemplo: false em todos os itens reais. Atualize preços, disponibilidade e links manualmente. Não há sincronização automática.

## Publicação

Antes de publicar, substitua em toda a pasta https://exemplo.invalid pela URL HTTPS real sem barra final. Isso atualiza os metadados das seis páginas, sitemap.xml e robots.txt. Confira os textos provisórios, os canais e todos os links. Envie o conteúdo da pasta para a raiz pública da hospedagem estática, mantendo index.html na raiz. Não é necessário executar comandos. Se substituir o site anterior, configure redirecionamentos dos caminhos antigos sem extensão para os respectivos arquivos .html. Envie o sitemap ao Search Console. Para atualizar, envie novamente os arquivos alterados e as imagens novas.
