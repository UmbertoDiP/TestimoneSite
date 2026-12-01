# Shift Recorder — sito

Landing statica (un solo `index.html`, zero build) per l'app Android Shift Recorder.

- Download APK: https://github.com/UmbertoDiP/ShiftRecorder/releases/latest
- Deploy: Cloudflare Pages, progetto `shiftrecorder` -> https://shiftrecorder.pages.dev
- Lingue: italiano (default) e inglese, switch in pagina (localStorage)
- Banner promozionale: ClearCvApp (https://clearcvapp.com)

## Deploy

```bash
npx wrangler pages deploy . --project-name shiftrecorder --branch main
node scripts/purge-cache.mjs   # opzionale, se il dominio ha cache
```

Il branch di produzione del progetto Pages e' `main`: verificarlo con
`npx wrangler pages deployment list --project-name shiftrecorder`.
