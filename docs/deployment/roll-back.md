---
name: roll-back
description: "Roll prod back to an earlier final tag, restoring the database dump first if needed."
related:
  - release-flow.md
  - operate.md
---

# Roll back

Run the `Release to prod` workflow from the Actions tab, with an earlier final tag (`v0.3.0`).\
It points `:prod` back at the images of that version, and refuses an rc tag.\
Only `Franck-dev-hub` and `JeremyLrs` can run it: a run started by another account is skipped,
and changes nothing.

Migrations do not roll back.\
Before each release, the server dumps the running database into `~/Server/backups/card-vault/`,
and keeps the last 7 dumps.\
Each dump is named after the version that ran before the release.\
When the release changed the schema, restore the dump on the server, in `~/Server/card-vault`,
before the roll back:

```bash
compose() { PROJECT_IMAGE_TAG=prod docker compose -f docker/compose.yaml -f docker/compose.prod.yaml \
  --env-file .env --env-file .env.prod --env-file .env.prod.local "$@"; }
compose stop api
compose exec -T database sh -c 'pg_restore --clean --if-exists -U "$POSTGRES_USER" -d "$POSTGRES_DB"' \
  < ~/Server/backups/card-vault/<dump>
```

Then run the roll back: the server deploys the earlier version and starts `api` again.
