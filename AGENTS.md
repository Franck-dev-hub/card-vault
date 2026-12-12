## Project Standards

Condensed Emagma conventions, filtered for this project:\
@.claude/standards.md

For the full standards, use `emagma:load-standards`.

## Agent skills

### Issue tracker

GitHub Issues (`gh` CLI), inferred from the repo's `origin` remote.\
Create, rewrite or split an issue with the `franck-dev-skills:create-issue`
skill.

### Commits

Write or split a commit with the `franck-dev-skills:commit-message` skill.

### Releases

The user cuts the release tags: agents suggest them, never run them.

### Ticket workflow

Read by `franck-dev-skills:ticket`.

- Board: GitHub Project 5, owner `Franck-dev-hub`, id `PVT_kwHOBQZ31c4BfHbQ`.\
  The owner is a user, so GraphQL uses `user(login:)`.
- Base branch: `develop`.
- Tests: `castor ci`.
- Plans: `docs/agents/plans/<bucket>/<n>-<slug>/plan.md`, bucket `0-99`,
  `100-199`, and so on.

| Field    | Field id                         | Options                                                                                             |
|----------|----------------------------------|-----------------------------------------------------------------------------------------------------|
| Status   | `PVTSSF_lAHOBQZ31c4BfHbQzhZcpCg` | Backlog `f75ad846`, Ready `61e4505c`, In progress `47fc9ee4`, In review `df73e18b`, Done `98236657` |
| Priority | `PVTSSF_lAHOBQZ31c4BfHbQzhZcpIM` | Urgent `79628723`, High `0a877460`, Medium `da944a9c`, Low `5f0ea1bf`                               |
| Size     | `PVTSSF_lAHOBQZ31c4BfHbQzhZcpIQ` | XS `6c6483d2`, S `f784b110`, M `7515a9f1`, L `817d0097`, XL `db339eb2`                              |
| Layer    | `PVTSSF_lAHOBQZ31c4BfHbQzhaTsRk` | backend `be27f5cf`, frontend `abca8bc1`, ml `5974a378`, infra `8cf1f37e`                            |

### Docs

| Doc                                           | Where                                                              | Skill                               |
|-----------------------------------------------|--------------------------------------------------------------------|-------------------------------------|
| Glossary                                      | `CONTEXT.md`                                                       | `mattpocock-skills:domain-modeling` |
| Decisions                                     | Notes with `## Revisit if`, in the `docs/` folder of their subject | `mattpocock-skills:domain-modeling` |
| Install, deployment, architecture, user guide | `docs/`, from `docs/index.md`, one index per folder                |                                     |
| Implementation plans, audits                  | `docs/agents/`, plans named after their ticket                     |                                     |

`docs/` is a Zettelkasten, laid out in `docs/contributing/docs-layout.md`.\
List the decisions with `grep -rl '^## Revisit if' docs/`.\
`docs/agents/` is gitignored: a local symlink to a folder synced across machines.\
Markdown: one sentence per line, a trailing `\` when the next sentence continues the paragraph,
100 characters per line at most.

## Language

- **Issues and tickets**: French or English.\
  Most contributors are French speakers and not all are fluent in English.
- **Code, docs and commits**: English.
- Never use em dashes.\
  Use commas, semicolons, colons, or full stops instead.
