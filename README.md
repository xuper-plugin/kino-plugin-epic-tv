# Epic+ TV (Kino plugin)

Partidos en vivo y canales de deportes. Motor de Oleada TV (`src/oleada/`, copia), pantalla propia (`src/ui.js`).
El panel del reproductor (`src/panel.js`) muestra marcador, cronología y alineaciones.
`plugin.js` es el bundle: se edita `src/` y se corre `npm run build`, luego `npm test` y `npm run validate`.

## Semilla

`src/relay/` es la copia de lo que Oleada usa para aportar una sesión anónima (ajuste `contributeSeeds`, cada 3 h, tras `home()`).
No hay respaldo por relay: el backend no sirve canales en vivo. `PLUGIN_VERSION` en `src/relay/config.js` sigue al manifiesto.

## Constantes en la bóveda

No van en el código. Desde `kino-plugin-oleadatv` (que tiene `.kino-vault.json`):

    node scripts/vault-blob.mjs --repo xuper-plugin/kino-plugin-epic-tv --manifest ../xuper-plugin/kino-plugin-epic-tv/kino-plugin.json --out ../xuper-plugin/kino-plugin-epic-tv/.kino-vault-blob.json

Pega `.kino-vault-blob.json` en https://secrets.kinoverse.app (repo ya publicado y firmado) y vuelve a firmar. Cada corrida rota la clave.
