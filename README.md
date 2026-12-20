# 🛒 Lista de Compras

Web app (PWA) de lista de compras simples, com cerca de 290 itens do dia a dia já cadastrados por categoria.

**Acesse:** https://lp-fernandes.github.io/lista-de-compras/

## Como usar
- **Adicionar itens:** toque nos itens do catálogo para colocar na lista, ou digite um item novo na busca.
- **Minha lista:** toque no círculo quando comprar — o item some (com opção de desfazer).
- **Do mês:** monte a lista do que você compra todo mês (ou comece pela sugestão). Marque o que está faltando: os itens sobem para o topo em "Preciso comprar", na ordem dos setores, e entram na lista de compras. Quando você compra, eles voltam para "Tenho em casa".
- **Menu ⋮:** compartilhar a lista no WhatsApp, abrir/fechar categorias, limpar lista.

## Instalar no celular
No navegador aparece o botão **Instalar app** no topo; ele some depois que o app é instalado.
- **Android (Chrome):** toque em "Instalar" ou menu ⋮ → "Adicionar à tela inicial".
- **iPhone (Safari):** Compartilhar → "Adicionar à Tela de Início".

Funciona offline. Tema claro, escuro ou automático (botão no topo e menu ⋮). Os dados ficam salvos só no aparelho (localStorage).

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | App completo (HTML, CSS e JS) e catálogo de itens |
| `manifest.webmanifest` | Dados de instalação do PWA |
| `sw.js` | Service worker (cache offline) |
| `icon-*.png` | Ícones do app (Android: `any` e `maskable`) |
| `apple-touch-icon.png` | Ícone do iPhone/iPad (180×180) |
| `favicon.svg`, `favicon-32.png` | Ícone da aba do navegador |
| `fonts/` | Bricolage Grotesque e Instrument Sans (licença OFL), embutidas para funcionar offline |

Ao alterar arquivos, aumente a versão do cache em `sw.js` (`compras-vN`) para os celulares receberem a atualização.
