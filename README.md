# Epic+ TV (Kino plugin)

Live sports agenda and TV channels inside Kino. Source in `src/`, bundled with `npm run build` into `plugin.js`.

Validate: `node <kino>/plugins/sdk/validate.mjs .`

The `epicKey` / `epicHeader` secrets in `kino-plugin.json` are placeholders until the owner seals the real value
(see `TODO(owner)` in the task report): `node sdk/seal.mjs --repo xuper-plugin/kino-plugin-epic-tv --name epicKey --use cipher-key --encoding hex`.

## TODO(owner): seal the Epic SECRET here

`kino-plugin.json` has NO `secrets` block yet: the validator rejects a placeholder seal, and the plaintext must not be invented
or committed. Seal the same bytes twice (names are free; code will use them) and add under `secrets`:

- typed key: `node sdk/seal.mjs --repo xuper-plugin/kino-plugin-epic-tv --name epicKey --use cipher-key --encoding hex`
- header secret: `node sdk/seal.mjs --repo xuper-plugin/kino-plugin-epic-tv --name epicHeader`

Both only travel to hosts listed in `hosts` (playlatam.site is the intended one).
