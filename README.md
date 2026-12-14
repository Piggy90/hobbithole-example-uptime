# Example Uptime — voorbeeld-plugin voor Hobbithole-dashboard

De kleinste werkende server-widget plugin: hij toont de HTTP-status en
responstijd van een URL op een app-tegel. Bedoeld als startpunt om je
eigen plugin van te kopiëren, en om de installatie via GitHub-URL te
testen.

## Installeren

In het Hobbithole-dashboard (1.10.5+): Settings → **Plugins** → plak
`https://github.com/Piggy90/hobbithole-example-uptime` → **Installeren**.
De plugin staat daarna standaard **uit**; zet hem aan in dezelfde lijst
en kies bij een app-tegel het widget-type "Example Uptime". Vul bij de
tegel de URL in die je wilt bewaken.

## Zelf een plugin maken

Een plugin is een map met `plugin.json` plus optioneel `server.js`
(widget-data) en/of `theme.json` (deelbaar thema). `server.js`
exporteert `fetchData(config)` en geeft
`{ title, primary: {label, value}, secondary: [{label, value}] }`
terug. Alleen Node-builtins en de global `fetch` — er wordt geen
`npm install` gedraaid.

Het volledige contract staat in `docs/PLUGINS.md` van het
[Hobbithole-dashboard](https://github.com/Piggy90/Hobbithole-dashboard).

> **Vertrouwen:** een plugin met `server.js` draait code op je server.
> Installeer alleen plugins van makers die je vertrouwt.
