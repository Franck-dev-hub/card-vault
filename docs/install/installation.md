---
name: installation
description: "Clone the repository, generate the dev secrets and start the dev stack with Castor."
related:
  - configuration.md
  - troubleshooting.md
  - ../contributing/dev-commands.md
---

# Installation

## Prerequisites

- Docker with Docker Compose
- Castor >=1.7
- Git

## Clone

```bash
git clone https://github.com/Franck-dev-hub/card-vault.git
cd card-vault
```

## Environment

Generate `.env.local` with random dev secrets, then fill in `HF_TOKEN` by hand.\
The same task enables the pre-push hook, which runs `castor ci` before every push.

```bash
castor setup:env
```

## Build and run

```bash
castor                   # list all tasks
castor docker:build      # build and start the dev stack, prints the URLs
castor setup:backend     # install PHP dependencies
```
