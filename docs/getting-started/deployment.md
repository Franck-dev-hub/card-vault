# Deployment

The servers pull their releases: nothing in GitHub can reach them.\
An rc tag builds the images once, and the final tag sends those same images to prod
([ADR 0008](../adr/0008-tag-as-release-artefact.md)).

```
tag vX.Y.Z-rc.N on release/X.Y.Z --> Build and Push to GHCR --> <service>:preprod
tag vX.Y.Z on the last rc commit --> Release to prod, no build --> <service>:prod
                                                                        |
              each server, every 5 minutes: did the digest of api:<env> change?
                                                                        |
          pg_dump, git checkout, compose pull, up -d, /health, Telegram
```

## Release a version

1. Cut `release/X.Y.Z` from `develop`, and push it:

   ```bash
   git switch -c release/X.Y.Z develop && git push -u origin release/X.Y.Z
   ```

2. Tag the pushed commit, and push the tag:

   ```bash
   git tag vX.Y.Z-rc.1 && git push origin vX.Y.Z-rc.1
   ```

   The CI builds the images and moves `:preprod` to them.
3. Push the fixes preprod needs to `release/X.Y.Z`, then tag `vX.Y.Z-rc.2`, and so on.
4. Once preprod is right, put the final tag on the commit of the last rc:

   ```bash
   git tag vX.Y.Z "vX.Y.Z-rc.N^{commit}" && git push origin vX.Y.Z
   ```

   The CI points `:vX.Y.Z` and `:prod` at the images of that rc, without a build.
5. Merge `release/X.Y.Z` into `develop`.

Within 5 minutes, Telegram says the release is live, or that it failed.\
The CI refuses an rc tag outside `release/X.Y.Z`, and a final tag on a commit without an rc of
the same version.

## Roll back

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

## Install on a server

Only once prod replaces the current site: the prod stack publishes ports 80 and 443.\
A machine runs one environment, as both stacks share the project name and port 80.

1. Clone the repository into `~/Server/card-vault`, and create `.env.prod.local` there
   (`.env.preprod.local` on the preprod machine).
2. Create a Telegram bot with @BotFather, then write its token and the chat id in
   `~/.config/card-vault-deploy/env`, readable by you only (`chmod 600`):

   ```
   TELEGRAM_BOT_TOKEN=<token>
   TELEGRAM_CHAT_ID=<chat id>
   ```

3. Write the agent:

   ```bash
   sed "s|__HOME__|$HOME|g" docker/deploy/fr.card-vault.deploy.plist \
     > ~/Library/LaunchAgents/fr.card-vault.deploy.plist
   ```

   On the preprod machine, set `CARD_VAULT_ENV` to `preprod` in the written file.
4. Load it:

   ```bash
   launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/fr.card-vault.deploy.plist
   ```

It runs as a LaunchAgent, in the session of the user who runs OrbStack: no `sudo`.

## Manual steps

These steps are done once, by hand.

1. Before the first release, in the repository settings, add a tag ruleset on `v*`.\
   Restrict creations, updates and deletions, and put only the people who release in its bypass
   list.\
   This ruleset decides who tags: the workflows ask for no other approval.\
   It covers neither a manual run nor a re-run of `Release to prod`.\
   So the workflow runs only for the accounts listed in `deploy.yaml`, a final tag included.
2. After the first rc tag, set the `api`, `frontend` and `ml` packages to public, in each
   package's settings on GitHub.\
   The server reads the registry without an account, so it cannot see a private package.
3. Once the server pulls its releases, cut the old access:
   - delete the repository secrets `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY` and
     `TAILSCALE_AUTHKEY`.
   - remove the public key of the CI from `~/.ssh/authorized_keys` on the server.
   - revoke the Tailscale auth key in the Tailscale admin console.

## Operate

A failed release is not retried: the next release replaces it.\
A failed secret check or dump leaves the repository and the stack as they were.\
Only tags that contain the script can be deployed this way: the checkout replaces the script with
the tag's version.

| Task                            | Command                                                              |
|---------------------------------|----------------------------------------------------------------------|
| Read the log                    | `tail ~/Library/Logs/card-vault-deploy.log`                          |
| See the decision, no change     | `DRY_RUN=1 bash docker/deploy/pull-deploy.sh`                        |
| Read the preprod image, on prod | `CARD_VAULT_TAG=preprod DRY_RUN=1 bash docker/deploy/pull-deploy.sh` |
| List the dumps                  | `ls ~/Server/backups/card-vault`                                     |
| Retry a failed release          | `rm ~/.local/state/card-vault-deploy/failed`                         |
| Run now                         | `launchctl kickstart gui/$(id -u)/fr.card-vault.deploy`              |
| Stop                            | `launchctl bootout gui/$(id -u)/fr.card-vault.deploy`                |
