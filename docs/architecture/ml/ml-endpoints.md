---
name: ml-endpoints
description: "The ML routes, and the shape of a `predict` request and of its 3 best matches."
related:
  - internal-ml-service.md
  - ../backend/endpoints.md
---

# ML endpoints

| Method | Path                 | Purpose               |
|--------|----------------------|-----------------------|
| GET    | `/ml/health`         | Liveness check        |
| POST   | `/ml/api/v1/predict` | Match a card image    |
| GET    | `/api/v1/docs`       | OpenAPI documentation |

`predict` takes `{"image": "<base64>"}`, a data URL prefix is accepted, 2 MB max.\
It answers 400 on invalid base64, otherwise the 3 best matches:

```json
[
  {
    "score": 0.9312,
    "data": {
      "...": "Card, as returned by the API"
    }
  }
]
```

Each match is enriched by calling the API single card route (`BACKEND_URL`, default
`http://api:8000`).\
When that call fails, the match carries `card_id` and `"error": "API Unreachable"` instead of
`data`.\
Pokémon only for now.
