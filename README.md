# AlMarket

Llista de la compra per a Mercadona. App web instal·lable (PWA): sense dependències ni compilació.

- `llista.js`: seccions i aliments per defecte (la nota «Compra») i com es diu cada cosa en castellà. Inclou la llista anterior, per a passar les dades dels mòbils que encara la tenen.
- `cataleg.js`: productes per categories. **Generat**, no l'edites a mà.
- `aliments.js`: diccionari per a reconéixer aliments en dietes, receptes i dictats. Si no en reconeix un, afig-lo ací.
- `detector.js`: trau aliments i quantitats d'un text. `importa.js`: micròfon, text, PDF i imatges.
- `lib/`: pdf.js 4.10.38 (Mozilla, Apache-2.0) i Tesseract.js 6 (Apache-2.0) amb els idiomes spa i cat. Es carreguen només quan fan falta.
- `app.js`, `estil.css`, `index.html`: l'app. Les dades es guarden només en el mòbil (`localStorage`).
- `sw.js`: fa que funcione sense cobertura. **Puja `V` en cada canvi** o el mòbil no s'actualitzarà.

## Actualitzar el catàleg

    curl -s --compressed https://tienda.mercadona.es/sitemap.xml -o /tmp/sitemap.xml
    python3 -I eines/prepara_cataleg.py /tmp/sitemap.xml cataleg.js

Ix del sitemap públic. El `robots.txt` de Mercadona prohibix rastrejar `/api`, per això no hi ha preus ni fotos.

## Provar-la

    python3 -m http.server 8765 --bind 127.0.0.1

## Límits de l'iPhone

- Una app web no pot eixir al menú «Compartir» d'iOS: el PDF o la captura s'adjunten des d'AlMarket.
- El reconeixement de veu no rep àudio a l'iPhone: allí el botó obri el teclat i es dicta amb el seu micròfon.
- Els PDF i les imatges es lligen dins del mòbil. La veu la processa el servei de dictat del sistema.
