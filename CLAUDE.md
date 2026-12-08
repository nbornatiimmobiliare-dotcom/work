# Note per Claude

- Il sito pubblicato (GitHub Pages) legge dal ramo `gh-pages`: ogni modifica va spinta sia su `main` sia su `gh-pages`.
- Le pagine sono cifrate con la chiave dell utente (page.enc): le novita per l app indipendente passano da `sync.js`.
- Dopo ogni modifica alzare la versione in `sw.js` (commento /* rN */).
