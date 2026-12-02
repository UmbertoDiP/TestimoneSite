# Shift Recorder — sito

Landing statica (un solo `index.html`, zero build) per l'app Android Shift Recorder.

- Download APK: https://github.com/UmbertoDiP/Testimone/releases/latest
- Deploy: Cloudflare Pages, progetto `shiftrecorder` -> https://shiftrecorder.pages.dev
- Lingue: italiano (default) e inglese, switch in pagina (localStorage)
- Pagine legali: `privacy.html` e `terms.html` (bilingui, nel footer)
- Banner promozionale: ClearCvApp (https://clearcvapp.com)

## Deploy

```bash
npx wrangler pages deploy . --project-name shiftrecorder --branch master
node scripts/purge-cache.mjs   # opzionale, se il dominio ha cache
```

Il branch di produzione del progetto Pages e' `master` (verificato il 2026-12-02): verificarlo con
`npx wrangler pages deployment list --project-name shiftrecorder`.
