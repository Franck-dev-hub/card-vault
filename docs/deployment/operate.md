---
name: operate
description: "Daily commands for the deploy agent on a server: log, dry run, dumps, retry, stop."
related:
  - server-install.md
  - roll-back.md
---

# Operate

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
