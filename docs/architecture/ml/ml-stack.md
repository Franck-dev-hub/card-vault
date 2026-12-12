---
name: ml-stack
description: "The ML service runs Python, FastAPI, DINOv2 and FAISS, with uv and two image targets."
related:
  - cpu-and-gpu.md
  - data-pipeline.md
---

# ML stack

Python, FastAPI, PyTorch, Hugging Face Transformers (DINOv2), FAISS.\
Dependencies are managed with uv (`pyproject.toml` + `uv.lock`) in the image build.\
Dev tools (ruff, mypy, pytest, pip-audit) live in the `dev` dependency group.\
The `ml_release` image has no dev tools, no uv binary and no extra apt packages.\
The `ml_dev` image adds uv and the dev group; every build names its target.
