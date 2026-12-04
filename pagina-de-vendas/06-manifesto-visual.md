# 06. Manifesto visual

| Encaixe | Conteúdo real | Proporção/direção | Desktop | Mobile | Destino |
|---|---|---|---|---|---|
| Hero | `Mockup hero - 2.png` | Proporção original, contain | até 790 px de largura | largura do contêiner, altura automática | `src/App.tsx` hero |
| Galeria | seis capas reais do kit | retrato, contain | cartões ~270 × 340 px | ~76vw × 300 px | `#previas` |
| Mecanismo | ícones vetoriais de interface | 4 etapas | 4 colunas | 2 colunas | seção mecanismo |
| Pitch | foto mãe/filho + capa `kit-principal.png` | foto 1:1 aproximada, capa retrato | foto ~390 px de altura | foto ~280 px | pitch intermediário |
| Produto completo | seis capas reais | composição em camadas sem deformação | área ~700 × 310 px | ~220 px de altura | seção de benefícios |
| Bônus 01 | `jardim-num-copo.jpg` | retrato, contain | ~170 × 210 px | ~112 × 145 px | card bônus |
| Bônus 02 | `show-talentos.jpg` | retrato, contain | ~170 × 210 px | ~112 × 145 px | card bônus |
| Oferta | seis capas reais | composição em camadas | ~540 × 230 px | ~185 px | card de preço |
| Prova social | três capturas reais | contain, sem corte | cartões ~300 px | ~78vw | carrossel depoimentos |

## Regras de composição

- Nenhuma capa ou página interna foi redesenhada.
- Capas e capturas usam `object-fit: contain`.
- A fotografia de uso usa `object-fit: cover` somente no enquadramento fotográfico.
- Preço, CTA e condições comerciais permanecem em HTML.
- O selo “30 atividades” é texto HTML sobre a composição de capas, não faz parte de uma imagem fabricada.
- Não há contador, urgência artificial ou valor riscado.
