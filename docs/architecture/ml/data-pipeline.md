---
name: data-pipeline
description: "From scraped card images to the FAISS index the service loads once and keeps in memory."
related:
  - recognition-by-similarity.md
  - ml-stack.md
  - ../../install/troubleshooting.md
---

# Data pipeline

1. `app/scrapping/` downloads card images and pushes them as the Hugging Face dataset
   `Franck-dev/CardVault` (`stream_to_hf.py`).
2. The service loads the FAISS index and metadata from its local cache at startup.\
   If absent, the first request downloads them prebuilt from that dataset, or builds them locally
   from the images.
3. Inference: the DINOv2 model and FAISS index are loaded once and kept in memory.\
   Handlers are `def` (FastAPI threadpool), never blocking async handlers for CPU-bound
   inference.

No training: DINOv2 is used as is, as an embedding model.
