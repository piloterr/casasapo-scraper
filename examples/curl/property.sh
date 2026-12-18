#!/usr/bin/env bash
# Casa Sapo Property API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./property.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/casasapo/property" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://casa.sapo.pt/comprar-apartamento-t3-sao-joao-da-madeira-824ef345-b4d7-11f0-9e61-060000000056.html
