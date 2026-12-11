# Eleiza Guedes · Estética Facial

Vitrine de demonstração em React para organizar informações públicas do perfil profissional e facilitar a substituição futura de fotos e vídeos.

## Executar localmente

1. Instale uma versão atual do Node.js.
2. Nesta pasta, execute `npm install`.
3. Execute `npm run dev` e abra o endereço local mostrado pelo Vite.

## Posicionamento das fotos e vídeos

As mídias que você colocou em `public/images/` e `public/videos/` já estão distribuídas pela página:

| Posição | Arquivo | Onde aparece |
| --- | --- | --- |
| Hero, retrato vertical | `public/images/Eleiza.jpg` | Foto principal na abertura |
| Marca | `public/images/Logo.jpg` | Header e seção sobre |
| Carrossel de trabalhos | Cuidados faciais, sobrancelhas e preparação para noivas | Carrossel horizontal de trabalhos |
| Conteúdos | 8 fotos e 7 vídeos em `public/` | Grade única com fotos ampliáveis e vídeos com controles |
| Carrossel horizontal | Fotos e vídeos nomeados por tema em `public/images/` e `public/videos/` | Percurso horizontal com os registros de tratamentos e conteúdos da profissional |

Os nomes e textos alternativos estão reunidos em `src/data/media.js`, e as informações da profissional e da marca em `src/data/client.js`.

## Organização

- `src/data/client.js`: informações, links e contato da profissional.
- `src/data/services.js`: categorias e descrições dos cuidados.
- `src/data/media.js`: posições, nomes previstos e descrições acessíveis de cada mídia.
- `src/components/`: header, hero, cuidados, carrossel, galeria, avaliações e contato.
- `src/hooks/useReveal.js`: revelação ao rolar, respeitando movimento reduzido.
- `src/styles/global.css` e `src/styles/eleiza.css`: estrutura visual e identidade cromática.
- `src/utils/links.js`: valida links externos para HTTPS.

## Pesquisa e conteúdo

Fontes consultadas em 10 de dezembro de 2026:

- [Instagram @eleiza.esteticafacial](https://www.instagram.com/eleiza.esteticafacial/)
- [Perfil da profissional no Google Maps](https://maps.app.goo.gl/MRWdFPfmAgDm5BKJ6)
- [Destaque público “Investimentos”](https://www.instagram.com/stories/highlights/18122432176285951/)

O perfil se apresenta como “Eleiza Guedes | Estética Facial Sorocaba, Limpeza de pele” e descreve a profissional como esteticista cosmetóloga, com protocolos personalizados e cuidados para a pele ao longo do ano. Os conteúdos e destaques indicam limpeza de pele, protocolos para acne, microagulhamento, Lavieen, skincare, design de sobrancelhas, henna, micropigmentação, preparação de pele para noivas, combos e produtos. A disponibilidade atual de cada serviço precisa ser confirmada com a profissional.

O Google Maps mostrava 5,0 estrelas e 56 avaliações na data da pesquisa, além do endereço Rua Estela Campolim, 31, Parque Campolim, Sorocaba/SP, CEP 18047-600 e telefone (11) 94315-8633. Esses dados podem mudar; confirme antes da publicação. A avaliação está resumida e atribuída ao Google Maps, com link para a fonte.

O destaque de investimentos continha valores antigos. Eles foram omitidos da página até serem confirmados. A combinação de 60% marfim, 30% sálvia e 10% dourado suave é uma interpretação visual da identidade pública do perfil, não um manual de marca fornecido pela profissional. A marca e as fotos permanecem como espaços reservados até você enviar os arquivos aprovados.

Antes de publicar, confirme com a Eleiza os serviços atuais, preços, endereço, telefone, uso de avaliações e autorização para as fotos e vídeos.
