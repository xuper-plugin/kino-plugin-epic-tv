# Epic+ TV (Kino plugin)

Partidos en vivo y canales de deportes. Motor de Oleada TV (`src/oleada/`, copia sin relay), pantalla propia (`src/ui.js`).
El panel del reproductor (`src/panel.js`) muestra marcador, cronología y alineaciones.
`plugin.js` es el bundle: se edita `src/` y se corre `npm run build`, luego `npm test` y `npm run validate`.

## Constantes en la bóveda

No van en el código. Desde `kino-plugin-oleadatv` (que tiene `.kino-vault.json`):

    node scripts/vault-blob.mjs --repo xuper-plugin/kino-plugin-epic-tv --manifest ../xuper-plugin/kino-plugin-epic-tv/kino-plugin.json --out ../xuper-plugin/kino-plugin-epic-tv/.kino-vault-blob.json

Pega `.kino-vault-blob.json` en https://secrets.kinoverse.app (repo ya publicado y firmado) y vuelve a firmar. Cada corrida rota la clave.
