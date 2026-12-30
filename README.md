# Caçador de bolets

Joc 3D en primera persona, al navegador: passeja per un bosc infinit i omple la cartilla en el mínim temps possible: cull els 20 bolets més freqüents de Catalunya, sis de tòxics, i fotografia els 12 animals.

**[Juga-hi](https://danieljulia.github.io/cacador-de-bolets/)**, a l'ordinador o al mòbil.

[![Reigs bords al peu d'un arbre, amb el títol «Caçador de bolets»](public/compartir-7-ca.jpg)](https://danieljulia.github.io/cacador-de-bolets/)

> És un joc: no el facis servir per identificar bolets de debò.

## Com es juga

- **La cartilla:** una casella per a cada bolet que has collit i per a cada animal que has fotografiat prou de prop. Quan és plena, s'acaba la partida i es guarda el teu millor temps. La partida es desa sola al navegador.
- **Els tòxics** també s'han de collir per marcar-los, però no van al cistell.
- **Espores daurades:** a prop d'un bolet que encara et falta (de 8 a 16 metres, més com més plena tens la cartilla), l'aire s'omple d'espores i una nota puja a mesura que t'hi acostes.
- **Cada bolet, al seu hàbitat:** pinedes, avetoses, rouredes, clarianes i prats. N'hi ha que surten sols i n'hi ha que surten en grup.
- **Cada espècie té una fitxa** amb foto, dades i una nota del 0 al 10.
- **Càmera:** clic dret del ratolí o la Z per aixecar-la i un altre cop per abaixar-la (o mantén-los premuts), la roda per al zoom i clic esquerre per fer la foto. Al mòbil, el botó de la càmera. Les fotos es guarden en una galeria dins del navegador (G), sense enviar res enlloc, i es poden baixar o esborrar.
- **Temps:** de vegades el cel es tapa i es posa a ploure. Per triar-lo: `?temps=sol`, `?temps=tapat` o `?temps=pluja`.
- **Animals:** esquirols, cabirols, porcs senglars (una truja amb garrins, que furga i deixa clapes de terra remoguda), gaigs, quatre mallerengues (carbonera, petita, blava i emplomallada), pit-roigs, guineus i picots garsers grossos, que repiquen als troncs. Cada mallerenga té el seu hàbitat: la carbonera, rouredes i vores de clariana; la petita, avetoses bosc endins; la blava, rouredes; l'emplomallada, pinedes. Entre la fullaraca hi ha eriçons, que es fan una bola si t'hi acostes. Quan plou, també surten salamandres i gripaus comuns, que rauquen, salten i s'inflen; si només et falten aquests, plourà de seguida. Sovint passen a prop teu. Si corres, fugen; si t'ajups i t'estàs quiet, s'acosten.

| Tecla | Què fa |
|---|---|
| `W A S D` | Caminar |
| Ratolí | Mirar |
| `Majúscules` | Córrer |
| `Espai` | Saltar (per passar troncs caiguts) |
| `C` | Ajupir-se |
| `E` | Collir |
| `B` | Cistell |
| `F` | Fitxa |
| `L` | Cartilla |
| `M` | Mapa |
| `N` | Engegar o apagar el so |
| `Esc` | Pausa |
| `H` | Mostrar o amagar les tecles |

Al mòbil, camina amb el dit a l'esquerra de la pantalla, mira amb el dit a la dreta i cull amb el botó «Cull».

## Provar-lo a l'ordinador

Cal Node 22.

```bash
npm ci
npm run build
```

El resultat és `dist/index.html`, un sol fitxer que s'obre directament al navegador. Només les lletres es carreguen de Google Fonts.

Per provar-lo en local, obre `dist/index.html` al navegador. Per provar-lo amb un mòbil de la mateixa wifi: `python3 -m http.server 8123 -d dist` i obre `http://IP-DE-L-ORDINADOR:8123`.

El joc és en català, castellà, anglès i suec. Tria l'idioma del navegador, i es pot canviar a la portada o a la pausa (o amb `?lang=ca`). Cada idioma té la seva adreça (`ca/`, `es/`, `en/`, `sv/`) amb les metadades traduïdes, que són a `meta.mjs`. Els textos traduïts són a `src/idioma-*.js`: la clau és el text en català.

Per publicar-lo en un altre web, indica'n l'adreça perquè surti bé en compartir-lo: `WEB=https://exemple.cat/bolets/ npm run build`.

Cada canvi a `main` es publica sol a GitHub Pages.

## Com està fet

Amb [three.js](https://threejs.org) i [esbuild](https://esbuild.github.io). Els arbres, el terreny, el cel, els bolets i els animals es generen amb codi, sense models 3D.

| Fitxer | Contingut |
|---|---|
| `src/main.js` | Partida, controls i pantalles |
| `src/mon.js` | Relleu, tipus de bosc i on surt cada bolet |
| `src/terra.js` | Terra, molsa i sotabosc |
| `src/arbres.js` | Arbres, roques i troncs |
| `src/bolets.js`, `src/models.js` | Models dels bolets |
| `src/animals.js`, `src/fauna.js` | Models dels animals i com es comporten |
| `src/especies.js` | Fitxa de cada espècie |
| `src/cel.js`, `src/llum.js`, `src/post.js` | Cel, llum, ombres i acabat de la imatge |
| `src/fotos.js` | Càmera i galeria |
| `src/temps.js` | Sol, cel tapat i pluja |
| `src/mans.js`, `src/ma.js` | Mans, navalla i cistell |
| `src/mapa.js` | Mapa del bosc |
| `src/so.js` | So |

Els scripts `tex/fes.mjs` i `sons/fes.mjs` van generar les textures i els sons. Necessiten les fotos i les gravacions originals, que no són al repositori.

## Crèdits

- **Sons:** gravacions de Freesound amb llicència CC0 o CC BY. Autors i enllaços a [sons/CREDITS.md](sons/CREDITS.md).
- **Fotos de les fitxes:** Wikimedia Commons, cadascuna amb la seva llicència. Autors i enllaços a [tex/CREDITS.md](tex/CREDITS.md).
- **Textos de les fitxes:** resumits de la [Viquipèdia](https://ca.wikipedia.org), CC BY-SA 4.0.
- **Tècniques gràfiques:** l'ampliació de la imatge és [FidelityFX Super Resolution 1](https://github.com/GPUOpen-Effects/FidelityFX-FSR), © Advanced Micro Devices, llicència MIT, adaptada de la versió de three.js. Les ombres que es difuminen, l'exposició automàtica i l'herba per parcel·les segueixen idees de [slop-newyork](https://github.com/mrdoob/slop-newyork), de mrdoob, llicència MIT.

## Llicència

El codi té [llicència MIT](LICENSE). Les fotos, els sons i els textos de les fitxes no hi entren: cadascun té la llicència indicada als crèdits.
