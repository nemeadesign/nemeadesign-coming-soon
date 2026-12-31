# nemeadesign.com — pagina "coming soon"

Pagina statica provvisoria per `www.nemeadesign.com`, finché il negozio Shopify non va online.
Pubblicata con GitHub Pages dal ramo `main`.

## Lingue

Una pagina per lingua, ognuna col suo indirizzo, collegate con `hreflang` perché Google le indicizzi una per una:
`/` inglese (apertura), poi `/de/`, `/es/`, `/fr/`, `/it/`, in quest'ordine (Claudio, 31/10/2026).

- Struttura e stile si cambiano **solo** in `index.html` (inglese). I testi di tutte le lingue stanno in
  `_strumenti/genera-lingue.js`. Dopo ogni modifica: `node _strumenti/genera-lingue.js`, che riscrive le 5 pagine.
- "Collezione" resta in italiano in tutte le lingue: è il nome della collezione e la firma del made in Italy.

## Iscrizione alla Collezione (Klaviyo)

Sotto il titolo c'è il modulo "Segui la Collezione": email, cosa interessa (Porsche 992, Tesla, Altro) e consenso.
Manda il contatto a Klaviyo con l'API client, che usa solo la chiave pubblica del sito.

- Una lista Klaviyo per lingua, perché Klaviyo ha una sola mail di conferma per lista: `LISTE` in cima allo script
  (EN `RAzkj9`, DE `XdvvRj`, ES `Vj2BTh`, FR `VfzRCB`, IT `Sc2T2d`, doppio consenso). La pagina sceglie la lista dal suo `lang`.
- Proprietà salvate sul profilo: `collezione_interesse` (`porsche-992`, `tesla`, `altro`, `non indicato`),
  `collezione_lingua`, `collezione_iscritto_il`.
- Per provare senza inviare nulla: `?demo=1`.
- Testi del modulo e dell'informativa privacy, nelle 5 lingue, in `_strumenti/genera-lingue.js`.
  Titolare del trattamento: NEMEA s.r.l. finché non è costituita NEMEA Design (decisione del 02/11/2026).

- Colori e logo: brand identity Nemea (NemeaOS, `progetti/brand-identity/`).
- Font: Urbanist (Google Fonts) al posto di Gilroy, finché non è confermata la licenza web di Gilroy.
  Gilroy non va mai messo in questo repository: è pubblico.
- Quando il dominio sarà collegato: aggiungere il file `CNAME` con `www.nemeadesign.com`
  e i record DNS di GitHub Pages. Al lancio del negozio il dominio passa a Shopify e questo repository si archivia.

## Pagina /2027 (auguri)

`2027/index.html`: biglietto interattivo di buon anno (il leone nel buio), in inglese, con `noindex` e senza link dalla home.
È generata: i sorgenti stanno in NemeaOS, `progetti/brand-identity/codice/biglietti-auguri/`. Online dal 27/12/2026, ok di Claudio.

## Film degli auguri 2027 sulla home

Blocco «auguri 2027» in `index.html` + `img/auguri-2027.js` e `img/auguri-2027.png` (generati, sorgenti nella stessa cartella di NemeaOS).
Si accende da solo nel browser dalle 00:00 dell'1/1/2027 a tutto il 10/1/2027 (ora italiana), una volta per visita, dura 4 secondi e poi lascia il sito.
Fuori da quelle date la home è quella normale e `/2027` porta alla home. Per vederlo comunque: `?auguri=prova`.
Dopo il 10/1/2027 il blocco si può togliere (poi rigenerare le lingue). Ok di Claudio il 31/12/2026.
