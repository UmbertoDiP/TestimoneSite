# Testimone — asset di brand (prompt e provenienza)

Deliverable in `C:\Users\umber\Documents\MyProjects\08-mobile-apps\ShiftRecorderSite\assets\brand\`:

| File | Pixel | Formato |
|---|---|---|
| tino-front.png | 1024x1024 | PNG RGBA (sfondo trasparente) |
| tino-poses.png | 1536x1024 | PNG RGBA (sfondo trasparente) |
| hero-bg.png | 1920x1080 | PNG RGB |
| og-cover.png | 1200x630 | PNG RGB |

## Come sono stati prodotti

1. Gemini chat (browser del container del fabbro, CDP 9333), una conversazione nuova per ogni immagine, una richiesta per immagine. Nessuna API a pagamento, nessun OpenRouter.
2. Estrazione del PNG reale dalla risposta (canvas -> dataURL), niente screenshot.
3. Post-produzione locale con Pillow:
   - `tino-front`, `tino-poses`: rimozione del fondo bianco in alpha (componenti bianche connesse al bordo + buchi chiusi che non hanno bianco di sfondo entro 10 px, cioe' lo spazio fra le gambe; restano il foglio e il bianco degli occhi), erosione 1 px + despill per togliere l'alone, ritaglio sul bounding box, riquadratura su tela trasparente con margine 5% (front) e 3,5% (poses).
   - `hero-bg`, `og-cover`: solo adattamento alla misura finale (ridimensionamento LANCZOS; per la cover, taglio centrato poi riduzione a 1200x630).
4. Verifica con parser PNG (lettura diretta del chunk IHDR, nessuna dipendenza): larghezza, altezza, bit depth, tipo colore, byte.

## Rigenerazioni (scartate e rifatte)

| Asset | Versione scartata | Motivo | Consegnata |
|---|---|---|---|
| tino-front | v1 | figura troppo piccola nel riquadro, griglia del microfono poco leggibile | v2 (prompt sotto) |
| tino-poses | v1 | personaggio con colori e volto diversi da tino-front | v2, generata allegando tino-front come riferimento |
| hero-bg | v1 | alone verde circolare con bordo netto | v2 (alone morbido) |
| hero-bg | v2 | griglia calendario con numeri (testo dentro l'immagine) | scartata |
| hero-bg | v3 | conteneva la scritta "Headline text" | scartata |
| hero-bg | v4 | nessun glifo, alone morbido a destra | consegnata |
| og-cover | v1 | personaggio diverso dal riferimento | v2, generata allegando tino-front come riferimento |

## Prompt esatti (quelli che hanno prodotto i file consegnati)


Generati con **Gemini chat** (browser del container, CDP 9333), costo zero: nessuna API a pagamento, nessun OpenRouter.
Una richiesta per immagine in una conversazione nuova; le figure con riferimento sono state generate allegando `tino-front.raw.png` come modello del personaggio.

## tino-front.png

- File consegnato: `tino-front.png`

```text
Create an original mascot character illustration, flat vector style, for a discreet call-recording app.

CHARACTER: a friendly anthropomorphic microphone named Tino, standing upright. The body IS the microphone: a tall rounded capsule with a clearly visible microphone grille on the upper half, made of thin evenly spaced horizontal and vertical lines, plus a slim metallic collar ring near the bottom of the capsule. Two large gentle friendly eyes below the grille, soft rounded eyebrows, a small warm smile with soft cheeks. A short simple coat with a diagonal shoulder strap that reads as a companion witness who walks beside you: absolutely NOT a police uniform, no badge, no weapon, no cap, no authority costume. One hand holds a small hexagonal shield with a simple check mark, the other hand relaxed.

STYLE: flat vector, thick clean crisp outlines, soft minimal shading, readable silhouette at tiny size, only mint green (#3DDC97) and soft blue (#6AA9FF) on the character over small deep navy (#0B0F14) details. Friendly, calm, reassuring. Original character, NOT a robot, NOT a car, NOT a real person, NOT an emoji, NOT a logo of any existing brand.

COMPOSITION: the character stands centered and LARGE, filling about 85 percent of the image height, head to feet fully visible with a narrow uniform margin, straight-on front view, small soft dark contact shadow directly under the feet.

BACKGROUND: completely flat pure white #FFFFFF, perfectly uniform, no gradient, no vignette, no texture, no pattern, no floor line.

NO TEXT, NO LETTERS, NO NUMBERS, NO CAPTIONS, NO WATERMARK, NO LOGO, NO UI ELEMENTS.

Aspect ratio 1:1, square, high resolution.
```

## tino-poses.png

- File consegnato: `tino-poses.png`
- Riferimento allegato: `C:\Users\umber\AppData\Local\Temp\opencode\testimone-forge\raw\tino-front.raw.png`

```text
The attached image is the exact character reference. Draw the SAME character, in the SAME colors, SAME face, SAME coat and SAME shield, as a model sheet with THREE poses side by side on one canvas.

CHARACTER: the same small friendly anthropomorphic microphone: tall rounded capsule body, thin microphone grille lines on the upper half, slim metallic collar ring near the bottom of the capsule, two large gentle eyes, soft eyebrows, small warm smile, short simple coat with a diagonal shoulder strap, small hexagonal shield with a check mark. Keep the exact same mint green (#3DDC97) and soft blue (#6AA9FF) colors, the same thick clean dark outlines, the same proportions. Absolutely NOT a police uniform, no badge, no weapon, no cap.

POSE 1 (left): listening, one hand raised near the side of the capsule like an ear, head slightly tilted, attentive and calm.
POSE 2 (center): protective, both hands holding the hexagonal shield with the check mark in front of the chest, determined but gentle expression.
POSE 3 (right): offering, one arm extended forward presenting a small white paper sheet with a subtle fingerprint mark, the other hand relaxed at the side.

STYLE: flat vector, clean crisp outlines, soft minimal shading, friendly and discreet.

COMPOSITION: three identical figures evenly spaced in one single row, all fully visible head to feet, aligned on the same baseline, generous margins.

BACKGROUND: completely flat pure white #FFFFFF, perfectly uniform, no gradient, no vignette, no texture, no floor line, no dividers, no frames.

NO TEXT, NO LETTERS, NO NUMBERS, NO LABELS, NO CAPTIONS, NO WATERMARK, NO LOGO.

Aspect ratio 3:2, landscape, high resolution.
```

## hero-bg.png

- File consegnato: `hero-bg.png`

```text
Create an abstract decorative background image for a website hero area, 16:9 landscape. It is a background only: no characters, no objects, no writing of any kind.

MOOD: discreet, trustworthy, technical, calm. Deep navy background (#0B0F14) with a very subtle darker vignette in the corners.

ELEMENTS: extremely subtle thin audio waveform lines running horizontally in the lower third; a barely visible grid of EMPTY thin rectangles that reads like a blank calendar, with nothing written inside the cells; a very soft, wide, diffuse mint green (#3DDC97) light bloom on the RIGHT side of the frame, with no visible circular edge and no hard shape, blending smoothly into the navy, with a slightly brighter soft blue (#6AA9FF) core.

COMPOSITION: the LEFT half is almost empty, dark and calm, with only smooth navy gradient; all visual interest is on the RIGHT side and along the bottom edge.

STYLE: modern flat vector, clean, minimal, premium, smooth gradients, no photographic elements, no 3D render, no people, no icons, no device mockups.

CRITICAL: the image must contain ZERO glyphs. Never draw words, letters, digits, labels, placeholder lines or mock typography anywhere. If any letterform appears the image is rejected.

Aspect ratio 16:9, 1920x1080, high resolution.
```

## og-cover.png

- File consegnato: `og-cover.png`
- Riferimento allegato: `C:\Users\umber\AppData\Local\Temp\opencode\testimone-forge\raw\tino-front.raw.png`

```text
The attached image is the exact character reference. Create a social share cover image, landscape, flat vector style, no text.

CHARACTER: the same character from the attached reference, in the same colors, same face, same coat and same shield, standing full figure on the right side of the frame: a small friendly anthropomorphic capsule microphone, thin microphone grille lines on the upper half, slim metallic collar ring, two large gentle eyes, small warm smile, short simple coat with diagonal shoulder strap, small hexagonal shield with a check mark. Absolutely NOT a police uniform, no badge, no weapon, no cap.

LAYOUT: the LEFT two thirds are calm and mostly empty (deep navy #0B0F14 background with one faint subtle audio waveform line and a very faint hexagonal grid pattern fading in), reserved for a title that will be added later. The character stands on the RIGHT third, large enough to be the focus, with a soft diffuse mint green (#3DDC97) glow behind him that has no hard edge.

STYLE: flat vector, clean crisp outlines, soft minimal shading, friendly, discreet, premium.

NO TEXT, NO LETTERS, NO NUMBERS, NO LOGO, NO WATERMARK, NO UI ELEMENTS.

Aspect ratio 16:9, landscape, high resolution.
```

## Note

- Nessuna immagine contiene testo: la scritta comparsa in una generazione di `hero-bg` e' stata individuata e rigenerata.
- `tino-front` resta leggibile a 64 px (provato: riduzione a 64 px su fondo #0B0F14).
- Palette effettiva: corpo verde menta #3DDC97, accenti blu #6AA9FF, contorni navy; fondo del sito #0B0F14.
- Il personaggio non e' un robot, non ha divise, non ha armi: mantello/giacca corta con cinghia a tracolla e scudo esagonale con segno di spunta (il foglio con impronta compare nella posa "porge").
- `PROMPT-body` e gli script di forgia vivono in `%TEMP%\opencode\testimone-forge` (fuori dal repo).
