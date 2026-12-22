# Zequinha Refrigeração

Site institucional em português brasileiro. Next.js App Router, React, TypeScript, CSS nativo, Lucide e Poppins local. O site gera páginas estáticas no build e usa o servidor Next para otimização de imagens. O catálogo é manual, sem carrinho, banco de dados ou conexão automática ao Mercado Livre.

## Rodar localmente

Instale Node.js 24 LTS com npm. Extraia o ZIP, entre na pasta site e execute:

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para testar a produção, pare o modo de desenvolvimento e execute:

```sh
npm run lint
npm run check
npm run build
npm start
```

## Diretórios

- app/page.tsx contém o início. As pastas estoque, historia, sobre, experiencia e contato definem as cinco rotas homônimas.
- app/layout.tsx reúne cabeçalho, rodapé e Schema.org. Veja também loading.tsx, robots.ts, sitemap.ts e icon.svg.
- app/style.css reúne paleta, escala fluida, botões, espaços, animações CSS, foco e regras para 1100, 800, 620 e 360 px.
- components/ui.tsx e nav.tsx concentram navegação e contato. sections.tsx agrupa blocos institucionais. interactive.tsx controla galeria, contador e cronologia. catalog.tsx contém a consulta local.
- data/site.ts reúne conteúdo, canais e metadados. data/products.ts contém o tipo Product e os itens.
- public/marca guarda os vetores e as aplicações do manual. public/empresa, public/historia e public/produtos recebem imagens.
- package.json e package-lock.json definem scripts e versões. next.config.ts, tsconfig.json e eslint.config.mjs controlam as ferramentas.

## Cadastrar produtos

Substitua a declaração de products e a constante sample em data/products.ts, preservando o tipo Product. Exemplo de formato para edição:

```ts
export const products: Product[] = [{
 id: "ex-01", name: "Exemplo", category: "Filtros", brand: "", model: "",
 photos: [], description: "Ficha pendente", specs: {"Dimensões": "A confirmar"},
 status: "Sob consulta", url: "", featured: true, demo: true
}]
```

Adicione um objeto por item com id exclusivo ou remova o objeto para excluir. Preencha marca, modelo, descrição e pares de especificações. Use photos com caminhos como ["/produtos/frente.webp", "/produtos/lado.webp"]. A primeira imagem é a capa. Use price numérico em reais ou omita. Os estados aceitos são Disponível, Indisponível e Sob consulta. A categoria gera o filtro automaticamente. Os três primeiros itens com featured verdadeiro aparecem na abertura. Remova demo nos itens reais e exclua todos os exemplos antes de publicar.

Cole em url o endereço HTTPS completo do anúncio individual verificado. Sem anúncio, a ação usa WhatsApp. Revise manualmente preço, disponibilidade e link a cada alteração. Para adotar um CMS, passe os itens tipados ao catálogo a partir da página no servidor.

## Conteúdo e pendências antes de publicar

1. Em data/site.ts preencha contact.whatsapp só com dígitos, DDI e DDD, e edite message mantendo espaço para o assunto. Sem número, os atalhos levam a /contato#canais. Preencha phone, email, address completo com cidade e UF, hours, cnpj e URLs completas em instagram, facebook e market. O endereço gera a consulta ao Maps. Valide os destinos com a empresa.
2. Complete identity com missão, visão, valores, equipe e instalações. Revise intro e principles. Edite os textos específicos nas páginas, incluindo a nota sobre fundação em historia/page.tsx. Em milestones acrescente objetos em ordem cronológica com date, title, text e photo (caminho local ou string vazia). O selo confirma o marco de 30 anos. Não indica data de fundação nem idade atual. O contador em components/interactive.tsx refere-se ao selo.
3. Em gallery preencha cada par de legenda e caminho. A galeria exibe fotos cadastradas e identifica espaços pendentes. Remova os mockups do manual se desejar. Use WebP horizontal 1600 × 900 para a galeria, 1200 × 750 para peças e imagens quadradas para a cronologia. Substitua public/empresa/estrada.webp por foto autorizada 16:9 com assunto à direita. Revise o recorte no celular e retire a legenda de imagem ilustrativa em app/page.tsx só após a troca. A cena atual foi gerada por IA e não representa frota da empresa.
4. Confira as informações comerciais, anúncios e fotos. Ajuste o texto das páginas conforme os dados aprovados. Não há formulário, scripts de análise ou cookies de marketing implementados. Antes de adicionar Analytics, avalie consentimento e política de privacidade.

## Publicação

Copie .env.example para .env.local e defina SITE_URL com a origem HTTPS definitiva sem barra final. Sem essa variável, os metadados usam localhost e robots.txt bloqueia rastreamento. Mantenha a variável vazia em homologação. O bloqueio de robôs não restringe acesso.

Envie o conteúdo de site a um repositório GitHub, importe o projeto na Vercel com preset Next.js, defina SITE_URL em produção e conecte o domínio com HTTPS. Se o repositório contiver a pasta site, indique-a como raiz. Alternativamente use Node com npm ci, npm run build e npm start atrás de proxy HTTPS. Refaça o build após alterações. Confira /robots.txt, /sitemap.xml, URLs canônicas, compartilhamento, links de saída e navegação por teclado. Verifique a propriedade no Search Console e envie o sitemap. Audite desempenho com Lighthouse no domínio definitivo.
