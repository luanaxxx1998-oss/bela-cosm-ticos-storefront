# Adaptação mobile da Bela Cosméticos

## Escopo
- Refinar a página do único produto existente, mantendo nome, imagens, vídeos, avaliações, preços, frete grátis e ausência da marca TikTok.
- Melhorar a seleção das opções de 1, 3 e 6 unidades e permitir ajustar a quantidade do pacote, com totais calculados a partir dos preços existentes.
- Fazer o carrinho, o resumo do pedido e o checkout usarem a mesma opção e quantidade, inclusive ao alterar o pedido ou voltar etapas.
- Manter somente Pix e identificar claramente o pagamento como demonstrativo/pendente de integração, sem QR Code ou confirmação de compra real.
- Não adicionar descontos, estoque ou recomendações de produtos inexistentes; preservar estados vazios, erros de formulário, acessibilidade e layout desktop.

## Implementação técnica
- Centralizar cálculo de pacote, quantidade e total em `src/lib/product.ts`.
- Atualizar `src/components/commerce-sheets.tsx`, `src/routes/index.tsx`, `src/routes/checkout.tsx`, `src/components/checkout-form.tsx` e `src/routes/pagamento.tsx` para compartilhar os mesmos dados validados na URL.
- Adicionar testes para totais com quantidade e validação dos parâmetros, sem alterar as regras de preço atuais.

## Verificação
- Executar os testes existentes e os novos testes.
- Testar no navegador o fluxo mobile completo: galeria, seleção, quantidade, carrinho vazio/preenchido, endereço, validação e tela Pix pendente.
- Conferir desktop e o build final.

## Limitação
- O vídeo citado não está disponível nos anexos acessíveis; a comparação quadro a quadro depende do reenvio. Até lá, a adaptação seguirá a estrutura e os dados já existentes na loja.
