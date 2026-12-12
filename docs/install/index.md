# Install

Set up the dev stack, its configuration and its versions.

- [installation](installation.md): Clone the repository, generate the dev secrets and start the dev
  stack with Castor. Open before setting up the dev stack.
- [configuration](configuration.md): Configuration goes through env files: `.env` committed,
  `.env.local` for local secrets. Open before adding or changing an environment variable.
- [env-holds-every-version](env-holds-every-version.md): `.env` is the only place a runtime or tool
  version is written, and Renovate scans it. Open before writing a version anywhere.
- [bump-a-version](bump-a-version.md): Steps to bump a runtime or tool version: `.env`, then the PHP
  or Python manifests. Open before upgrading a runtime or a tool.
- [troubleshooting](troubleshooting.md): FAQ for the dev stack: missing env file, ML index, busy
  ports, unhealthy services. Open before debugging the dev stack.
