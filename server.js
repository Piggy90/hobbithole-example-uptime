// Voorbeeld server-widget. Contract: fetchData(config) geeft
// { title, primary: {label, value}, secondary: [{label, value}] } terug.
// config komt uit de app-tegel (url, apiKey, username, ...).
// Alleen Node builtins + global fetch: plugins installeren geen npm-pakketten.

async function fetchData(config) {
  const url = (config && config.url) || '';
  if (!url) throw new Error('Geen URL ingesteld');
  const start = Date.now();
  const res = await fetch(url, { signal: AbortSignal.timeout(5000), redirect: 'manual' });
  const ms = Date.now() - start;
  return {
    title: 'Uptime',
    primary: { label: 'Status', value: res.ok || res.status < 400 ? `Online (${res.status})` : `Fout (${res.status})` },
    secondary: [{ label: 'Responstijd', value: `${ms} ms` }],
  };
}

module.exports = { fetchData };
