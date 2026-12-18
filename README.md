<p align="center">
  <a href="https://www.piloterr.com"><img src="images/banner.png" alt="Casa Sapo Scraper API by Piloterr – scrape Casa Sapo data as JSON" width="100%"></a>
</p>

# Casa Sapo Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Casa Sapo Scraper API** lets you extract public data from Casa Sapo as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Casa Sapo Property API** — Read one Casa Sapo apartment for sale, with price, size, rooms, energy rating, and the seller.
- **Casa Sapo Search API** — Search Casa Sapo apartments in Portugal by place or listing URL, with price, size, and location.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Casa Sapo Property API](#casa-sapo-property-api) | `/v2/casasapo/property` | 200 | Read one Casa Sapo apartment for sale, with price, size, rooms, energy rating, and the seller. |
| [Casa Sapo Search API](#casa-sapo-search-api) | `/v2/casasapo/search` | 200 | Search Casa Sapo apartments in Portugal by place or listing URL, with price, size, and location. |

## Table of contents

- [How it works](#how-it-works)
- [Casa Sapo Property API](#casa-sapo-property-api)
- [Casa Sapo Search API](#casa-sapo-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Casa Sapo Property API

Read one Casa Sapo apartment for sale, with price, size, rooms, energy rating, and the seller.

`GET | POST https://api.piloterr.com/v2/casasapo/property` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Casa Sapo property URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/casasapo/property",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type CasaSapoProperty = {
  id?: string;
  url?: string;
  name?: string;
  image?: string;
  price?: number;
  bedrooms?: number;
  currency?: string;
  latitude?: number;
  location?: string;
  bathrooms?: number;
  condition?: string;
  longitude?: number;
  posted_at?: string;
  reference?: string;
  seller_url?: string;
  surface_m2?: number;
  description?: string;
  seller_name?: string;
  energy_rating?: string;
  gross_area_m2?: number;
  price_display?: string;
  property_type?: string;
  seller_address?: string;
};

const params = new URLSearchParams({
  "query": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html",
});

const response = await fetch(`https://api.piloterr.com/v2/casasapo/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as CasaSapoProperty;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/casasapo/property
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "824ef345-b4d7-11f0-9e61-060000000056",
  "url": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html",
  "name": "Apartamento T3 para comprar em São João da Madeira",
  "image": "https://media.casasapo.pt/Z720x540/OAYES/S5/C5561/P28585192/Tphoto/IDe82cb401-0000-0500-0000-000017809606.JPG",
  "price": 270000,
  "bedrooms": 3,
  "currency": "EUR",
  "latitude": 40.89855635,
  "location": "São João da Madeira",
  "bathrooms": 3,
  "condition": "Usado",
  "longitude": -8.4915994296,
  "posted_at": "2025-10-29",
  "reference": "CasaSAPO_2287",
  "seller_url": "http://larfacil.pt",
  "surface_m2": 166,
  "description": "Apartamento de localização central.Cozinha e copa,duas suites,terraço,garagem fechada",
  "seller_name": "example",
  "energy_rating": "D",
  "gross_area_m2": 270,
  "price_display": "270.000 €",
  "property_type": "Apartamentos",
  "seller_address": "Avenida Dr. Renato Araújo, nº 511"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string |  |
| `url` | string |  |
| `name` | string |  |
| `image` | string |  |
| `price` | integer |  |
| `bedrooms` | integer |  |
| `currency` | string |  |
| `latitude` | number |  |
| `location` | string |  |
| `bathrooms` | integer |  |
| `condition` | string |  |
| `longitude` | number |  |
| `posted_at` | string |  |
| `reference` | string |  |
| `seller_url` | string |  |
| `surface_m2` | integer |  |
| `description` | string |  |
| `seller_name` | string |  |
| `energy_rating` | string |  |
| `gross_area_m2` | integer |  |
| `price_display` | string |  |
| `property_type` | string |  |
| `seller_address` | string |  |

## Casa Sapo Search API

Search Casa Sapo apartments in Portugal by place or listing URL, with price, size, and location.

`GET | POST https://api.piloterr.com/v2/casasapo/search` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Place keyword or a Casa Sapo listing URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/casasapo/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "porto",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type CasaSapoSearch = {
  results?: {
    id?: string;
    url?: string;
    name?: string;
    image?: string;
    price?: number;
    bedrooms?: number;
    currency?: string;
    location?: string;
    posted_at?: string;
    surface_m2?: number;
    description?: string;
    seller_name?: string;
    price_display?: string;
    property_type?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: unknown;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "porto",
});

const response = await fetch(`https://api.piloterr.com/v2/casasapo/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as CasaSapoSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/casasapo/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "porto"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "824ef345-b4d7-11f0-9e61-060000000056",
      "url": "https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html",
      "name": "Apartamento T3 São João da Madeira, São João da Madeira",
      "image": "https://media.casasapo.pt/Z720x540/OAYES/S5/C5561/P28585192/Tphoto/IDe82cb401-0000-0500-0000-000017809606.JPG",
      "price": 270000,
      "bedrooms": 3,
      "currency": "EUR",
      "location": "São João da Madeira",
      "posted_at": "2025-10-29",
      "surface_m2": 166,
      "description": "Apartamento de localização central.Cozinha e copa,duas suites,terraço,garagem fechada",
      "seller_name": "example",
      "price_display": "270.000 €",
      "property_type": "Apartamentos"
    }
  ],
  "pagination": {
    "next": "https://casa.sapo.pt/comprar-apartamentos/?pn=2",
    "page": 1,
    "per_page": 26,
    "total_pages": null,
    "total_results": 60729
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].name` | string |  |
| `results[].image` | string |  |
| `results[].price` | integer |  |
| `results[].bedrooms` | integer |  |
| `results[].currency` | string |  |
| `results[].location` | string |  |
| `results[].posted_at` | string |  |
| `results[].surface_m2` | integer |  |
| `results[].description` | string |  |
| `results[].seller_name` | string |  |
| `results[].price_display` | string |  |
| `results[].property_type` | string |  |
| `pagination` | object |  |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | null |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Property | Search |
|---|---|---|
| cURL (Bash) | [`property`](examples/curl/property.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`property`](examples/php/property.php) | [`search`](examples/php/search.php) |
| C# | [`property`](examples/csharp/Property.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`property`](examples/go/property.go) | [`search`](examples/go/search.go) |
| Java | [`property`](examples/java/PropertyExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`property`](examples/ruby/property.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`property`](examples/nodejs/property.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Casa Sapo plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Casa Sapo?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/casasapo/property` **200**, `/v2/casasapo/search` **200**. See the [Piloterr website](https://www.piloterr.com) for plans.

### What data does the Casa Sapo API return?

Each endpoint returns structured JSON: **Casa Sapo Property** — `id`, `url`, `name`, `image`, `price`, `bedrooms`; **Casa Sapo Search** — `results[]`, `results[].id`, `results[].url`, `results[].name`, `results[].image`, `results[].price`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Automobile.tn Scraper API](https://github.com/piloterr/automobiletn-scraper)
- [Autoplius Scraper API](https://github.com/piloterr/autoplius-scraper)
- [AutoScout24 Scraper API](https://github.com/piloterr/autoscout24-scraper)
- [Autotalli Scraper API](https://github.com/piloterr/autotalli-scraper)
- [Autotrader Scraper API](https://github.com/piloterr/autotrader-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library).
- 🔑 [Get your API key](https://app.piloterr.com).

---

<p align="center">
  <a href="https://www.piloterr.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Casa Sapo is a trademark of its respective owner. This repository is not affiliated with or endorsed by Casa Sapo. Examples are released under the MIT license.</sub>
