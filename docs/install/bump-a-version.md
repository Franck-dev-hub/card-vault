---
name: bump-a-version
description: "Steps to bump a runtime or tool version: `.env`, then the PHP or Python manifests."
related:
  - env-holds-every-version.md
---

# Bump a version

1. Change its line in `.env`, and the digest below it when it has one.
2. For PHP, also change `require.php` and `config.platform.php` in `apps/api/composer.json`, then
   run `castor backend:composer update --lock`.
3. For Python, also change `requires-python` in `apps/ml/pyproject.toml`.
4. Run `castor lint:versions`.
