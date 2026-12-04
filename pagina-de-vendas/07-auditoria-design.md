# 07. Auditoria de design e validação

## Auditoria estática da implementação

| Critério | Estado | Observação |
|---|---|---|
| Ordem comercial 50 Lições adaptada | Implementada | Condicionais sem prova foram omitidos e documentados |
| Headline aprovada | Preservada | Sem nova rodada de criação |
| Hero com CTA para prévias | Implementado | `#previas` |
| CTAs intermediários e fecho | Implementados | `#oferta` |
| Checkout externo único | Implementado | Somente CTA do card de preço |
| Pixel Meta base | Preservado | ID e eventos do `index.html` mantidos |
| Evento InitiateCheckout | Preservado | Mantido no clique do botão de preço |
| Provas reais | Reutilizadas | Capas e capturas existentes |
| Preço, garantia e entrega | Preservados | Sem inventar parcelamento, ancoragem ou prazo |
| Carrosséis | Implementados | Autoavanço, navegação, pausa por interação e suporte a movimento reduzido |
| FAQ | Implementado | Botões com `aria-expanded` |
| Responsividade | CSS implementado | Breakpoints desktop, tablet e mobile |
| Foco e texto alternativo | Implementados | Revisão manual ainda necessária |

## Pendências de validação em navegador

- Executar `npm run build` na branch.
- Abrir preview de produção em desktop, tablet e dois tamanhos de celular.
- Verificar console, recursos 404 e caminhos de todas as imagens.
- Validar carrosséis com mouse, toque e teclado.
- Medir Lighthouse (Performance, Acessibilidade, Boas Práticas e SEO), LCP e CLS.
- Confirmar que os três depoimentos podem ser republicados e que as condições da garantia correspondem ao checkout atual.

**Status:** revisão de código e arquitetura registrada; auditoria de runtime/build ainda depende de executar a branch no ambiente de preview. Não declarar a publicação como concluída até essa validação.
