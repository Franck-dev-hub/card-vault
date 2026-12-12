# Machine learning

Card recognition by image similarity (DINOv2 + FAISS).

- [ml-stack](ml-stack.md): The ML service runs Python, FastAPI, DINOv2 and FAISS, with uv and two
  image targets. Open before adding a dependency or building an image.
- [cpu-and-gpu](cpu-and-gpu.md): Torch comes with the `cpu` or `gpu` extra: images and CI use `cpu`,
  the workstation `gpu`. Open before syncing torch or running on a GPU.
- [ml-endpoints](ml-endpoints.md): The ML routes, and the shape of a `predict` request and of its 3
  best matches. Open before calling or changing an ML route.
- [data-pipeline](data-pipeline.md): From scraped card images to the FAISS index the service loads
  once and keeps in memory. Open before touching the dataset or the index.
- [internal-ml-service](internal-ml-service.md): Only the API reaches the ML service: no public
  port, and the proxy answers 404 on `/ml/*`. Open before exposing or calling the ML service.
- [recognition-by-similarity](recognition-by-similarity.md): A scan returns the 3 catalogue cards
  whose images look most alike, with no training. Open before changing how a card is matched.
- [photos-never-stored](photos-never-stored.md): A scanned photo is used to find the card, then
  forgotten: never on disk, in a database or a log. Open before writing a scan anywhere.
