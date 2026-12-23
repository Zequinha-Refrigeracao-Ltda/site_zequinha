# Zequinha Refrigeração — site em HTML

Extraia todo o ZIP e abra index.html no navegador com JavaScript habilitado. Preserve as pastas. Não há instalação, compilação, servidor de aplicação ou dependências externas obrigatórias. Se o navegador bloquear arquivos locais, use a extensão Live Server do VS Code ou uma hospedagem estática.

## Onde editar

Abra a pasta no VS Code. Salve em UTF-8 e recarregue o navegador após cada alteração. Nos arquivos de dados, preserve aspas, vírgulas e colchetes. Nunca inclua senhas ou chaves privadas.

- index.html, estoque.html, historia.html, sobre.html, experiencia.html e contato.html são as páginas. Edite os textos específicos, títulos e descrições diretamente nelas. A navegação e o rodapé estão repetidos nas seis páginas.
- dados/empresa.js contém contact, intro, principles, identity e gallery. Em contact preencha whatsapp com 55 + DDD + número, somente dígitos. Mantenha um espaço no fim de message para receber o assunto. Informe telefone com DDD em phone, email, endereço completo em address, horário em hours, URLs completas com HTTPS em instagram, facebook e market, e CNPJ em cnpj. Use null sem aspas para ocultar uma rede social ausente. Sem WhatsApp, os atalhos direcionam à página de contato. O endereço gera o link do Google Maps.
- Em dados/empresa.js, identity reúne missão, visão e propósito. Cada linha de principles contém nome, definição e exemplo prático. Sobre Nós apresenta os seis princípios e Experiência mostra suas aplicações. Em gallery cadastre as fotos da página inicial, por exemplo "imagens/empresa/fachada.webp".
- dados/historia.js contém milestones. Duplique cada objeto com date, title, text e photo em ordem cronológica. Use "imagens/historia/fundacao.webp" ou "" se não houver foto. Substitua em historia.html o aviso de confirmação sobre fundação. Os 30 anos indicam o marco do selo oficial. Para alterar o contador, edite o número em .years em index.html e experiencia.html. Confira também os textos e o selo.
- A abertura mostra a sede em imagens/empresa/estrada.webp. A animação de entrada e o efeito de movimento do mouse ficam em css/site.css (.acervo) e index.html (pointermove). A preferência por movimento reduzido desativa os efeitos.
- css/site.css concentra a identidade visual, responsividade e animações. js/site.js controla navegação, galeria, contatos e cronologia. js/catalogo.js controla pesquisa, filtros e detalhes. Fontes e ícones incluem licenças locais.

## Catálogo

Em dados/produtos.js substitua os quatro exemplos. Cada objeto representa um item. Duplique ou remova objetos completos, separados por vírgula. Use id exclusivo, nome, categoria, marca, modelo, descricao, especificacoes e fotos. Exemplo de formato para os campos de imagem e detalhes técnicos:

```js
fotos: ["imagens/produtos/frente.webp", "imagens/produtos/lateral.webp"],
especificacoes: { "Referência": "Código da peça", "Aplicação": "Modelo compatível" },
```

Use imagens 1200 × 750 px. A primeira será capa. Em preco use número com ponto decimal ou null para ocultar. Em status use "Disponível", "Indisponível" ou "Sob consulta". A categoria cria o filtro. Em url cole o anúncio HTTPS do Mercado Livre ou mantenha "" para consulta pelo WhatsApp. O campo market em dados/empresa.js é o link da loja. Use destaque: true nos itens da abertura, que exibe os três primeiros destaques. Use exemplo: false em todos os itens reais. Atualize preços, disponibilidade e links manualmente. Não há sincronização automática.

## Publicação

Antes de publicar, substitua em toda a pasta https://exemplo.invalid pela URL HTTPS real sem barra final. Isso atualiza os metadados das sete páginas, sitemap.xml e robots.txt. Confira os textos provisórios, os canais e todos os links. Envie o conteúdo da pasta para a raiz pública da hospedagem estática, mantendo index.html na raiz. Não é necessário executar comandos. Se substituir o site anterior, configure redirecionamentos dos caminhos antigos sem extensão para os respectivos arquivos .html. Envie o sitemap ao Search Console. Para atualizar, envie novamente os arquivos alterados e as imagens novas.

## Antes de publicar — privacidade

- Confirme razão social, CNPJ, identidade do controlador e canal de atendimento aos titulares. Em dados/privacidade.js informe email público (ou contact.email em dados/empresa.js). Teste o recebimento e defina responsáveis, verificação de identidade, prazos de resposta e exclusão. Informe o encarregado quando aplicável.
- Revise privacidade.html com o responsável jurídico antes da publicação. Confirme as bases legais, períodos de retenção de logs, atendimento e notas fiscais, contratos de hospedagem e fornecedores, locais e mecanismos de transferência internacional, obrigações de segurança e processo de incidentes. Documente o tratamento e a justificativa para o armazenamento necessário.
- Para usar GA4 crie um fluxo Web no Google Analytics. Desative a medição otimizada automática, especialmente links de saída, pesquisa e formulários, e mantenha publicidade, Google Signals, compartilhamentos opcionais e vínculos com Ads desativados. Defina a retenção de eventos e divulgue o prazo na política. Não use dados pessoais em URLs, títulos ou eventos. Use o ID público G-... em dados/privacidade.js. Não adicione outro snippet ou integração automática do provedor. Deixe o ID vazio para desativar. Com ID e e-mail válidos o aviso pede nova escolha. O evento clique_mercado_livre registra abertura do anúncio, não venda. O domínio e a conta do Analytics devem ser validados antes de publicar.
- A preferência local zequinha.privacidade guarda versão, horário e autorização por até 180 dias. Aumente versao para mudanças relevantes. Não existe registro de consentimento no servidor neste projeto estático. Avalie a necessidade de comprovação e mantenha histórico das versões do aviso. Cookies próprios de análise com prefixo zq são apagados ao revogar. Teste em HTTPS no domínio final, inclusive cookies e scripts injetados pelo provedor. Verifique os eventos no relatório em tempo real com autorização, e a ausência de coleta antes do aceite e após recusa ou revogação.
