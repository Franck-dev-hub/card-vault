---
name: server-install
description: "Install the pull deploy agent on a prod or preprod machine, as a launchd LaunchAgent."
related:
  - release-flow.md
  - manual-steps.md
  - operate.md
---

# Install on a server

Only once prod replaces the current site: the prod stack publishes ports 80 and 443.\
Preprod can share the machine: its own compose project, on `127.0.0.1:8091`, behind basic auth.\
A public proxy joins the internal network `card-vault-edge` to reach its Caddy, and nothing else.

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

   For preprod, see [Preprod beside prod](#preprod-beside-prod).
4. Load it:

   ```bash
   launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/fr.card-vault.deploy.plist
   ```

It runs as a LaunchAgent, in the session of the user who runs OrbStack: no `sudo`.

## Preprod beside prod

Preprod gets its own checkout, agent, log, state and dumps, so it never touches prod's.

1. Clone the repository into `~/Server/card-vault-preprod`, and create `.env.preprod.local`
   there, with the basic auth login and its hash single-quoted, as it holds `$`:

   ```bash
   docker run --rm caddy:2.11 caddy hash-password --plaintext '<password>'
   ```

   ```
   PREPROD_AUTH_USER=<login>
   PREPROD_AUTH_HASH='<hash>'
   ```

2. Write the agent:

   ```bash
   plist=~/Library/LaunchAgents/fr.card-vault.deploy-preprod.plist
   sed -e "s|__HOME__/Server/card-vault|$HOME/Server/card-vault-preprod|g" \
       -e "s|__HOME__|$HOME|g" -e "s|card-vault-deploy.log|card-vault-deploy-preprod.log|g" \
       docker/deploy/fr.card-vault.deploy.plist > "$plist"
   plutil -replace Label -string fr.card-vault.deploy-preprod "$plist"
   plutil -replace EnvironmentVariables.CARD_VAULT_ENV -string preprod "$plist"
   plutil -insert EnvironmentVariables.XDG_STATE_HOME -string "$HOME/.local/state/preprod" "$plist"
   plutil -insert EnvironmentVariables.CARD_VAULT_BACKUP_DIR \
       -string "$HOME/Server/backups/card-vault-preprod" "$plist"
   ```

3. Load it with `launchctl bootstrap gui/$(id -u) "$plist"`.

The proxy of the server routes the preprod domain to `127.0.0.1:8091`, and `PROJECT_DOMAIN` in
`.env.preprod.local` holds that domain: Caddy answers only to it.
