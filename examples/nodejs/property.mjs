// Casa Sapo Property API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node property.mjs

const params = new URLSearchParams({
  "query": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html",
});

const response = await fetch(`https://api.piloterr.com/v2/casasapo/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
