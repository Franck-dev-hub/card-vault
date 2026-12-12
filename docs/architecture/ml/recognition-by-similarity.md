---
name: recognition-by-similarity
description: "A scan returns the 3 catalogue cards whose images look most alike, with no training."
related:
  - data-pipeline.md
  - photos-never-stored.md
---

# Recognise cards by image similarity, without training

A scan compares the photo with every catalogue image and returns the 3 most similar cards.\
A pretrained model (DINOv2) turns each image into a fingerprint, and a search library (FAISS)
finds the closest fingerprints.\
Nothing is trained on our cards: a new extension only needs its images, one per card.\
It works in manual tests, but its accuracy on real phone photos is not measured on a dataset yet.

## Why

A classifier trained on the catalogue needs many photos per card, and a new training run for every
extension.

## Revisit if

- The evaluation set measures the accuracy on real phone photos, and finds it too low.\
  Fine-tuning on augmented catalogue images is the next option to measure against it.
