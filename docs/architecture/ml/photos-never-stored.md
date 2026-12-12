---
name: photos-never-stored
description: "A scanned photo is used to find the card, then forgotten: never on disk, in a database or a log."
related:
  - recognition-by-similarity.md
  - internal-ml-service.md
---

# Never store a scanned photo

A photo sent to `/api/scan` is used to find the card, then forgotten: it is never written to disk,
a database or a log.\
A failed scan cannot be replayed from the server: the user takes the photo again.\
Training relies on augmented catalogue images and on an evaluation set built from photos taken on
purpose.

## Why

The privacy policy promises that scanned photos are not kept.\
They show the user's home, hands and surroundings.\
Real phone photos would be the best data to train the model on.

## Revisit if

- The model needs real user photos to reach its target accuracy.\
  Keeping them, even opt-in, changes the privacy policy and the processing register first.
